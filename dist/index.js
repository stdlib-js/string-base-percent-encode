"use strict";var o=function(v,r){return function(){try{return r||v((r={exports:{}}).exports,r),r.exports}catch(a){throw (r=0, a)}};};var n=o(function(g,i){
var E=require('@stdlib/string-base-uppercase/dist'),c=require('@stdlib/string-utf16-to-utf8-array/dist'),s=95,f=46,p=45,N=126,R=48,l=57,q=65,A=90,D=97,I=122;function O(v){var r,a,u,t,e;for(t=c(v),u=t.length,a="",e=0;e<u;e++)r=t[e],r>=R&&r<=l||r>=q&&r<=A||r>=D&&r<=I||r===p||r===f||r===s||r===N?a+=v.charAt(e):a+="%"+E(r.toString(16));return a}i.exports=O
});var T=n();module.exports=T;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
