/* 오프라인 함수 그래프 도구 — 자체 구현 (v1.4)
 *
 * v1.4 확정 D: 자체 구현을 유지한다. 특정 상용 그래프 서비스와 "동일/동급"이라는 표현은 쓰지 않는다.
 *   이 도구는 시험 화면에 제공되는 그래프 도구를 재현한 것이 아니며, 그 도구와 기능이 같다고 주장하지 않는다.
 *   외부 API·CDN·외부 호출 없이 이 파일 안의 파서와 플로터만 쓴다(0원 원칙).
 *
 * 안전: 입력은 eval/new Function으로 실행하지 않는다. 아래 문법만 허용하는 재귀 하강 파서를 쓴다.
 *   숫자, x, pi, e, + - * / ^, 괄호, 함수 sin cos tan sqrt abs ln log exp floor round.
 *   길이 상한 120자, 토큰 상한 200개. 그 밖은 오류로 돌려보낸다.
 */
(function (root) {
  'use strict';

  var MAX_LEN = 120;
  var MAX_TOKENS = 200;
  var FUNCS = ['sin', 'cos', 'tan', 'sqrt', 'abs', 'ln', 'log', 'exp', 'floor', 'round'];

  function tokenize(src) {
    if (typeof src !== 'string') throw new TypeError('수식은 문자열이어야 합니다.');
    var s = src.replace(/\s+/g, '');
    if (s === '') throw new SyntaxError('수식이 비었습니다.');
    if (s.length > MAX_LEN) throw new RangeError('수식이 너무 깁니다(최대 ' + MAX_LEN + '자).');
    var out = [];
    var i = 0;
    while (i < s.length) {
      var c = s[i];
      if (/[0-9.]/.test(c)) {
        var num = '';
        while (i < s.length && /[0-9.]/.test(s[i])) { num += s[i]; i++; }
        if ((num.match(/\./g) || []).length > 1) throw new SyntaxError('숫자 형식 오류: ' + num);
        out.push({ t: 'num', v: Number(num) });
        continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var id = '';
        while (i < s.length && /[a-zA-Z]/.test(s[i])) { id += s[i]; i++; }
        if (id === 'x') out.push({ t: 'var' });
        else if (id === 'pi') out.push({ t: 'num', v: Math.PI });
        else if (id === 'e') out.push({ t: 'num', v: Math.E });
        else if (FUNCS.indexOf(id) >= 0) out.push({ t: 'func', v: id });
        else throw new SyntaxError('허용하지 않는 이름: ' + id);
        continue;
      }
      if ('+-*/^()'.indexOf(c) >= 0) { out.push({ t: 'op', v: c }); i++; continue; }
      throw new SyntaxError('허용하지 않는 문자: ' + c);
    }
    if (out.length > MAX_TOKENS) throw new RangeError('토큰이 너무 많습니다.');
    return out;
  }

  // 6x, 2(x+1), 3pi 처럼 곱셈 기호를 생략한 표기를 위해 * 를 명시적으로 넣는다.
  function insertImplicitMultiply(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var prev = out[out.length - 1];
      if (prev) {
        var prevEnds = prev.t === 'num' || prev.t === 'var' || (prev.t === 'op' && prev.v === ')');
        var tokStarts = tok.t === 'num' || tok.t === 'var' || tok.t === 'func' || (tok.t === 'op' && tok.v === '(');
        if (prevEnds && tokStarts) out.push({ t: 'op', v: '*' });
      }
      out.push(tok);
    }
    return out;
  }

  // 문법: expr := term (('+'|'-') term)* ; term := unary (('*'|'/') unary)* ;
  //       unary := ('-'|'+') unary | power ; power := atom ('^' unary)? ;
  //       atom := num | var | func '(' expr ')' | '(' expr ')'
  function parse(tokens) {
    var pos = 0;
    function peek() { return tokens[pos]; }
    function eat(t, v) {
      var tok = tokens[pos];
      if (!tok || tok.t !== t || (v !== undefined && tok.v !== v)) throw new SyntaxError('예상치 못한 토큰');
      pos++;
      return tok;
    }
    function parseExpr() {
      var node = parseTerm();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        var op = tokens[pos++].v;
        node = { k: 'bin', op: op, l: node, r: parseTerm() };
      }
      return node;
    }
    function parseTerm() {
      var node = parseUnary();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) {
        var op = tokens[pos++].v;
        node = { k: 'bin', op: op, l: node, r: parseUnary() };
      }
      return node;
    }
    function parseUnary() {
      if (peek() && peek().t === 'op' && (peek().v === '-' || peek().v === '+')) {
        var op = tokens[pos++].v;
        var inner = parseUnary();
        return op === '-' ? { k: 'neg', a: inner } : inner;
      }
      return parsePower();
    }
    function parsePower() {
      var base = parseAtom();
      if (peek() && peek().t === 'op' && peek().v === '^') {
        pos++;
        return { k: 'bin', op: '^', l: base, r: parseUnary() };
      }
      return base;
    }
    function parseAtom() {
      var tok = peek();
      if (!tok) throw new SyntaxError('수식이 일찍 끝났습니다.');
      if (tok.t === 'num') { pos++; return { k: 'num', v: tok.v }; }
      if (tok.t === 'var') { pos++; return { k: 'var' }; }
      if (tok.t === 'func') {
        pos++;
        eat('op', '(');
        var arg = parseExpr();
        eat('op', ')');
        return { k: 'call', fn: tok.v, a: arg };
      }
      if (tok.t === 'op' && tok.v === '(') {
        pos++;
        var inner = parseExpr();
        eat('op', ')');
        return inner;
      }
      throw new SyntaxError('예상치 못한 토큰: ' + tok.v);
    }
    var ast = parseExpr();
    if (pos !== tokens.length) throw new SyntaxError('남은 토큰이 있습니다.');
    return ast;
  }

  function evaluate(node, x) {
    switch (node.k) {
      case 'num': return node.v;
      case 'var': return x;
      case 'neg': return -evaluate(node.a, x);
      case 'bin': {
        var a = evaluate(node.l, x);
        var b = evaluate(node.r, x);
        if (node.op === '+') return a + b;
        if (node.op === '-') return a - b;
        if (node.op === '*') return a * b;
        if (node.op === '/') return a / b;
        return Math.pow(a, b);
      }
      case 'call': {
        var v = evaluate(node.a, x);
        switch (node.fn) {
          case 'sin': return Math.sin(v);
          case 'cos': return Math.cos(v);
          case 'tan': return Math.tan(v);
          case 'sqrt': return Math.sqrt(v);
          case 'abs': return Math.abs(v);
          case 'ln': return Math.log(v);
          case 'log': return Math.log(v) / Math.LN10;
          case 'exp': return Math.exp(v);
          case 'floor': return Math.floor(v);
          case 'round': return Math.round(v);
          default: return NaN;
        }
      }
      default: return NaN;
    }
  }

  function usesX(node) {
    if (!node) return false;
    if (node.k === 'var') return true;
    if (node.k === 'neg') return usesX(node.a);
    if (node.k === 'bin') return usesX(node.l) || usesX(node.r);
    if (node.k === 'call') return usesX(node.a);
    return false;
  }

  function compile(src) {
    try {
      var ast = parse(insertImplicitMultiply(tokenize(src)));
      return {
        ok: true,
        ast: ast,
        usesX: usesX(ast),
        eval: function (x) { return evaluate(ast, x); }
      };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  // 화면 그리기용 표본. 유한하지 않은 값(NaN/±Infinity)은 건너뛴다.
  function sample(src, xmin, xmax, n) {
    var compiled = compile(src);
    if (!compiled.ok) return compiled;
    if (!(isFinite(xmin) && isFinite(xmax)) || xmax <= xmin) return { ok: false, error: 'x 범위가 올바르지 않습니다.' };
    var count = Math.max(2, Math.min(2000, Math.floor(n || 320)));
    var points = [];
    var skipped = 0;
    for (var i = 0; i < count; i++) {
      var x = xmin + (xmax - xmin) * (i / (count - 1));
      var y = compiled.eval(x);
      if (!isFinite(y)) { skipped++; continue; }
      points.push({ x: x, y: y });
    }
    return { ok: true, points: points, skipped: skipped, usesX: compiled.usesX };
  }

  root.VXGraph = {
    FUNCS: FUNCS,
    MAX_LEN: MAX_LEN,
    compile: compile,
    sample: sample
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

if (typeof module === 'object' && module.exports) module.exports = (typeof globalThis!=='undefined'?globalThis:this).VXGraph;
