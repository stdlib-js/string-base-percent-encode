// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import t from"https://cdn.jsdelivr.net/gh/stdlib-js/string-base-uppercase@v1.0.1-esm/index.mjs";import r from"https://cdn.jsdelivr.net/gh/stdlib-js/string-utf16-to-utf8-array@v0.2.3-esm/index.mjs";function s(s){var e,n,i,d,o;for(i=(d=r(s)).length,n="",o=0;o<i;o++)n+=(e=d[o])>=48&&e<=57||e>=65&&e<=90||e>=97&&e<=122||45===e||46===e||95===e||126===e?s.charAt(o):"%"+t(e.toString(16));return n}export{s as default};
//# sourceMappingURL=index.mjs.map
