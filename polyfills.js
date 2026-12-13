/* Local, targeted compatibility helpers. No third-party polyfill service. */
if(!Element.prototype.matches)Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector;
if(!Element.prototype.closest)Element.prototype.closest=function(s){var e=this;while(e){if(e.matches(s))return e;e=e.parentElement}return null};
if(!Array.from)Array.from=function(a){return Array.prototype.slice.call(a)};
if(!Array.prototype.flatMap)Array.prototype.flatMap=function(f,t){return Array.prototype.concat.apply([],this.map(f,t))};
