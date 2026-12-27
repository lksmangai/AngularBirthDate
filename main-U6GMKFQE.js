var J_=Object.defineProperty,ev=Object.defineProperties;var tv=Object.getOwnPropertyDescriptors;var Kf=Object.getOwnPropertySymbols;var nv=Object.prototype.hasOwnProperty,rv=Object.prototype.propertyIsEnumerable;var Qf=(t,n,e)=>n in t?J_(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,C=(t,n)=>{for(var e in n||={})nv.call(n,e)&&Qf(t,e,n[e]);if(Kf)for(var e of Kf(n))rv.call(n,e)&&Qf(t,e,n[e]);return t},W=(t,n)=>ev(t,tv(n));var ki=[null],Jo=[!1],zn=1,iv=null,Ve=Symbol("SIGNAL");function w(t){let n=ki[0];return ki[0]=t,n}function ra(){return ki[0]}var $n={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Cn(t){if(Jo[0])throw new Error("");let n=ki[0];if(n===null)return;n.consumerOnSignalRead(t);let e=n.producersTail;if(e!==void 0&&e.producer===t)return;let r,i=n.recomputing;if(i&&(r=e!==void 0?e.nextProducer:n.producers,r!==void 0&&r.producer===t)){n.producersTail=r,r.lastReadVersion=t.version,r.knownValidAtEpoch=zn;return}let o=t.consumersTail;if(o!==void 0&&o.consumer===n&&(!i||o.knownValidAtEpoch===zn))return;let a=Ir(n),s={producer:t,consumer:n,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:zn,lastReadVersion:t.version,nextConsumer:void 0};n.producersTail=s,e!==void 0?e.nextProducer=s:n.producers=s,a&&tp(t,s)}function Xf(){zn++}function Ri(t){if(!(Ir(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===zn)){if(!t.producerMustRecompute(t)&&!xr(t)){na(t);return}t.producerRecomputeValue(t),na(t)}}function ql(t){if(t.consumers===void 0)return;let n=Jo[0];Jo[0]=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let r=e.consumer;r.dirty||ov(r)}}finally{Jo[0]=n}}function Yl(){return ki[0]?.consumerAllowSignalWrites!==!1}function ov(t){t.dirty=!0,ql(t),t.consumerMarkedDirty?.(t)}function na(t){t.dirty=!1,t.lastCleanEpoch=zn}function wn(t){return t&&Jf(t),w(t)}function Jf(t){if(t.producersTail?.knownValidAtEpoch===zn){let n=t.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}t.producersTail=void 0,t.recomputing=!0}function Gn(t,n){w(n),t&&ep(t)}function ep(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(Ir(t))do e=Zl(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function xr(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,r=n.lastReadVersion;if(r!==e.version||(Ri(e),r!==e.version))return!0}return!1}function En(t){if(Ir(t)){let n=t.producers;for(;n!==void 0;)n=Zl(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function tp(t,n){let e=t.consumersTail,r=Ir(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!r)for(let i=t.producers;i!==void 0;i=i.nextProducer)tp(i.producer,i)}function Zl(t){let n=t.producer,e=t.nextProducer,r=t.nextConsumer,i=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,r!==void 0?r.prevConsumer=i:n.consumersTail=i,i!==void 0)i.nextConsumer=r;else if(n.consumers=r,!Ir(n)){let o=n.producers;for(;o!==void 0;)o=Zl(o)}return e}function Ir(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function ia(t){iv?.(t)}function oa(t,n){return Object.is(t,n)}function Oi(t,n){let e=Object.create(av);e.computation=t,n!==void 0&&(e.equal=n);let r=()=>{if(Ri(e),Cn(e),e.value===Un)throw e.error;return e.value};return r[Ve]=e,ia(e),r}var ea=Symbol("UNSET"),ta=Symbol("COMPUTING"),Un=Symbol("ERRORED"),av=W(C({},$n),{value:ea,dirty:!0,error:null,equal:oa,kind:"computed",producerMustRecompute(t){return t.value===ea||t.value===ta},producerRecomputeValue(t){if(t.value===ta)throw new Error("");let n=t.value;t.value=ta;let e=wn(t),r,i=!1;try{r=t.computation(),w(null),i=n!==ea&&n!==Un&&r!==Un&&t.equal(n,r),t.error=null}catch(o){r=Un,t.error=o}finally{Gn(t,e)}if(i){t.value=n;return}t.value=r,t.version++}});function sv(){throw new Error}var np=sv;function rp(t){np(t)}function Kl(t){np=t}var lv=null;function Ql(t,n){let e=Object.create(Mr);e.value=t,n!==void 0&&(e.equal=n);let r=()=>ip(e);return r[Ve]=e,ia(e),[r,a=>Wn(e,a),a=>Xl(e,a)]}function ip(t){return Cn(t),t.value}function Wn(t,n){Yl()||rp(t),t.equal(t.value,n)||(t.value=n,dv(t))}function Xl(t,n){Yl()||rp(t),Wn(t,n(t.value))}var Mr=W(C({},$n),{equal:oa,value:void 0,kind:"signal"});function dv(t){t.version++,Xf(),ql(t),lv?.(t)}var Jl=W(C({},$n),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function ed(t){if(t.dirty=!1,t.version>0&&!xr(t))return;t.version++;let n=wn(t);try{t.cleanup(),t.fn()}finally{Gn(t,n)}}var td=[void 0];function aa(){return td[0]}function Bt(t){let n=td[0];return td[0]=t,n}var op=Symbol("NotFound");function Nr(t){return t===op||t?.name==="\u0275NotFound"}function ap(t){let n=w(null);try{return t()}finally{w(n)}}function K(t){return typeof t=="function"}function sa(t){let e=t(r=>{Error.call(r),r.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var la=sa(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((r,i)=>`${i+1}) ${r.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function qn(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var Q=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:r}=this;if(K(r))try{r()}catch(o){n=o instanceof la?o.errors:[o]}let{_finalizers:i}=this;if(i){this._finalizers=null;for(let o of i)try{sp(o)}catch(a){n=n??[],a instanceof la?n=[...n,...a.errors]:n.push(a)}}if(n)throw new la(n)}}add(n){var e;if(n&&n!==this)if(this.closed)sp(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&qn(e,n)}remove(n){let{_finalizers:e}=this;e&&qn(e,n),n instanceof t&&n._removeParent(this)}};Q.EMPTY=(()=>{let t=new Q;return t.closed=!0,t})();var nd=Q.EMPTY;function da(t){return t instanceof Q||t&&"closed"in t&&K(t.remove)&&K(t.add)&&K(t.unsubscribe)}function sp(t){K(t)?t():t.unsubscribe()}var kt={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Ar={setTimeout(t,n,...e){let{delegate:r}=Ar;return r?.setTimeout?r.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Ar;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function ca(t){Ar.setTimeout(()=>{let{onUnhandledError:n}=kt;if(n)n(t);else throw t})}function Fi(){}var lp=rd("C",void 0,void 0);function dp(t){return rd("E",void 0,t)}function cp(t){return rd("N",t,void 0)}function rd(t,n,e){return{kind:t,value:n,error:e}}var Yn=null;function Tr(t){if(kt.useDeprecatedSynchronousErrorHandling){let n=!Yn;if(n&&(Yn={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:r}=Yn;if(Yn=null,e)throw r}}else t()}function up(t){kt.useDeprecatedSynchronousErrorHandling&&Yn&&(Yn.errorThrown=!0,Yn.error=t)}var Zn=class extends Q{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,da(n)&&n.add(this)):this.destination=fv}static create(n,e,r){return new Kt(n,e,r)}next(n){this.isStopped?od(cp(n),this):this._next(n)}error(n){this.isStopped?od(dp(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?od(lp,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},cv=Function.prototype.bind;function id(t,n){return cv.call(t,n)}var ad=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(r){ua(r)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(r){ua(r)}else ua(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){ua(e)}}},Kt=class extends Zn{constructor(n,e,r){super();let i;if(K(n)||!n)i={next:n??void 0,error:e??void 0,complete:r??void 0};else{let o;this&&kt.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),i={next:n.next&&id(n.next,o),error:n.error&&id(n.error,o),complete:n.complete&&id(n.complete,o)}):i=n}this.destination=new ad(i)}};function ua(t){kt.useDeprecatedSynchronousErrorHandling?up(t):ca(t)}function uv(t){throw t}function od(t,n){let{onStoppedNotification:e}=kt;e&&Ar.setTimeout(()=>e(t,n))}var fv={closed:!0,next:Fi,error:uv,complete:Fi};var kr=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Rr(t){return t}function fp(t){return t.length===0?Rr:t.length===1?t[0]:function(e){return t.reduce((r,i)=>i(r),e)}}var X=class t{constructor(n){n&&(this._subscribe=n)}lift(n){let e=new t;return e.source=this,e.operator=n,e}subscribe(n,e,r){let i=mv(n)?n:new Kt(n,e,r);return Tr(()=>{let{operator:o,source:a}=this;i.add(o?o.call(i,a):a?this._subscribe(i):this._trySubscribe(i))}),i}_trySubscribe(n){try{return this._subscribe(n)}catch(e){n.error(e)}}forEach(n,e){return e=pp(e),new e((r,i)=>{let o=new Kt({next:a=>{try{n(a)}catch(s){i(s),o.unsubscribe()}},error:i,complete:r});this.subscribe(o)})}_subscribe(n){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(n)}[kr](){return this}pipe(...n){return fp(n)(this)}toPromise(n){return n=pp(n),new n((e,r)=>{let i;this.subscribe(o=>i=o,o=>r(o),()=>e(i))})}};X.create=t=>new X(t);function pp(t){var n;return(n=t??kt.Promise)!==null&&n!==void 0?n:Promise}function pv(t){return t&&K(t.next)&&K(t.error)&&K(t.complete)}function mv(t){return t&&t instanceof Zn||pv(t)&&da(t)}function hv(t){return K(t?.lift)}function be(t){return n=>{if(hv(n))return n.lift(function(e){try{return t(e,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function Ee(t,n,e,r,i){return new sd(t,n,e,r,i)}var sd=class extends Zn{constructor(n,e,r,i,o,a){super(n),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=e?function(s){try{e(s)}catch(l){n.error(l)}}:super._next,this._error=i?function(s){try{i(s)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};var mp=sa(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var S=class extends X{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let e=new fa(this,this);return e.operator=n,e}_throwIfClosed(){if(this.closed)throw new mp}next(n){Tr(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(n)}})}error(n){Tr(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:e}=this;for(;e.length;)e.shift().error(n)}})}complete(){Tr(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:e,isStopped:r,observers:i}=this;return e||r?nd:(this.currentObservers=null,i.push(n),new Q(()=>{this.currentObservers=null,qn(i,n)}))}_checkFinalizedStatuses(n){let{hasError:e,thrownError:r,isStopped:i}=this;e?n.error(r):i&&n.complete()}asObservable(){let n=new X;return n.source=this,n}};S.create=(t,n)=>new fa(t,n);var fa=class extends S{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,r;(r=(e=this.destination)===null||e===void 0?void 0:e.next)===null||r===void 0||r.call(e,n)}error(n){var e,r;(r=(e=this.destination)===null||e===void 0?void 0:e.error)===null||r===void 0||r.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,r;return(r=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&r!==void 0?r:nd}};var Kn=class extends S{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:r}=this;if(n)throw e;return this._throwIfClosed(),r}next(n){super.next(this._value=n)}};var Pi={now(){return(Pi.delegate||Date).now()},delegate:void 0};var pa=class extends S{constructor(n=1/0,e=1/0,r=Pi){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:r,_infiniteTimeWindow:i,_timestampProvider:o,_windowTime:a}=this;e||(r.push(n),!i&&r.push(o.now()+a)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:r,_buffer:i}=this,o=i.slice();for(let a=0;a<o.length&&!n.closed;a+=r?1:2)n.next(o[a]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:r,_infiniteTimeWindow:i}=this,o=(i?1:2)*n;if(n<1/0&&o<r.length&&r.splice(0,r.length-o),!i){let a=e.now(),s=0;for(let l=1;l<r.length&&r[l]<=a;l+=2)s=l;s&&r.splice(0,s+1)}}};var ma=class extends Q{constructor(n,e){super()}schedule(n,e=0){return this}};var Li={setInterval(t,n,...e){let{delegate:r}=Li;return r?.setInterval?r.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=Li;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var ha=class extends ma{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var r;if(this.closed)return this;this.state=n;let i=this.id,o=this.scheduler;return i!=null&&(this.id=this.recycleAsyncId(o,i,e)),this.pending=!0,this.delay=e,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,r=0){return Li.setInterval(n.flush.bind(n,this),r)}recycleAsyncId(n,e,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return e;e!=null&&Li.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let r=this._execute(n,e);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let r=!1,i;try{this.work(n)}catch(o){r=!0,i=o||new Error("Scheduled action threw falsy error")}if(r)return this.unsubscribe(),i}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:r}=e;this.work=this.state=this.scheduler=null,this.pending=!1,qn(r,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var Or=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,r){return new this.schedulerActionCtor(this,n).schedule(r,e)}};Or.now=Pi.now;var ga=class extends Or{constructor(n,e=Or.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let r;this._active=!0;do if(r=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,r){for(;n=e.shift();)n.unsubscribe();throw r}}};var ld=new ga(ha),hp=ld;var Qn=new X(t=>t.complete());function ya(t){return t&&K(t.schedule)}function dd(t){return t[t.length-1]}function gp(t){return K(dd(t))?t.pop():void 0}function Sn(t){return ya(dd(t))?t.pop():void 0}function yp(t,n){return typeof dd(t)=="number"?t.pop():n}function _p(t,n,e,r){function i(o){return o instanceof e?o:new e(function(a){a(o)})}return new(e||(e=Promise))(function(o,a){function s(c){try{d(r.next(c))}catch(u){a(u)}}function l(c){try{d(r.throw(c))}catch(u){a(u)}}function d(c){c.done?o(c.value):i(c.value).then(s,l)}d((r=r.apply(t,n||[])).next())})}function bp(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],r=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function Xn(t){return this instanceof Xn?(this.v=t,this):new Xn(t)}function vp(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=e.apply(t,n||[]),i,o=[];return i=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),i[Symbol.asyncIterator]=function(){return this},i;function a(p){return function(h){return Promise.resolve(h).then(p,u)}}function s(p,h){r[p]&&(i[p]=function(_){return new Promise(function(I,V){o.push([p,_,I,V])>1||l(p,_)})},h&&(i[p]=h(i[p])))}function l(p,h){try{d(r[p](h))}catch(_){m(o[0][3],_)}}function d(p){p.value instanceof Xn?Promise.resolve(p.value.v).then(c,u):m(o[0][2],p)}function c(p){l("next",p)}function u(p){l("throw",p)}function m(p,h){p(h),o.shift(),o.length&&l(o[0][0],o[0][1])}}function Dp(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof bp=="function"?bp(t):t[Symbol.iterator](),e={},r("next"),r("throw"),r("return"),e[Symbol.asyncIterator]=function(){return this},e);function r(o){e[o]=t[o]&&function(a){return new Promise(function(s,l){a=t[o](a),i(s,l,a.done,a.value)})}}function i(o,a,s,l){Promise.resolve(l).then(function(d){o({value:d,done:s})},a)}}var ba=(t=>t&&typeof t.length=="number"&&typeof t!="function");function _a(t){return K(t?.then)}function va(t){return K(t[kr])}function Da(t){return Symbol.asyncIterator&&K(t?.[Symbol.asyncIterator])}function Ca(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function gv(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var wa=gv();function Ea(t){return K(t?.[wa])}function Sa(t){return vp(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:r,done:i}=yield Xn(e.read());if(i)return yield Xn(void 0);yield yield Xn(r)}}finally{e.releaseLock()}})}function xa(t){return K(t?.getReader)}function Ne(t){if(t instanceof X)return t;if(t!=null){if(va(t))return yv(t);if(ba(t))return bv(t);if(_a(t))return _v(t);if(Da(t))return Cp(t);if(Ea(t))return vv(t);if(xa(t))return Dv(t)}throw Ca(t)}function yv(t){return new X(n=>{let e=t[kr]();if(K(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function bv(t){return new X(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function _v(t){return new X(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,ca)})}function vv(t){return new X(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function Cp(t){return new X(n=>{Cv(t,n).catch(e=>n.error(e))})}function Dv(t){return Cp(Sa(t))}function Cv(t,n){var e,r,i,o;return _p(this,void 0,void 0,function*(){try{for(e=Dp(t);r=yield e.next(),!r.done;){let a=r.value;if(n.next(a),n.closed)return}}catch(a){i={error:a}}finally{try{r&&!r.done&&(o=e.return)&&(yield o.call(e))}finally{if(i)throw i.error}}n.complete()})}function vt(t,n,e,r=0,i=!1){let o=n.schedule(function(){e(),i?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(o),!i)return o}function Ia(t,n=0){return be((e,r)=>{e.subscribe(Ee(r,i=>vt(r,t,()=>r.next(i),n),()=>vt(r,t,()=>r.complete(),n),i=>vt(r,t,()=>r.error(i),n)))})}function Ma(t,n=0){return be((e,r)=>{r.add(t.schedule(()=>e.subscribe(r),n))})}function wp(t,n){return Ne(t).pipe(Ma(n),Ia(n))}function Ep(t,n){return Ne(t).pipe(Ma(n),Ia(n))}function Sp(t,n){return new X(e=>{let r=0;return n.schedule(function(){r===t.length?e.complete():(e.next(t[r++]),e.closed||this.schedule())})})}function xp(t,n){return new X(e=>{let r;return vt(e,n,()=>{r=t[wa](),vt(e,n,()=>{let i,o;try{({value:i,done:o}=r.next())}catch(a){e.error(a);return}o?e.complete():e.next(i)},0,!0)}),()=>K(r?.return)&&r.return()})}function Na(t,n){if(!t)throw new Error("Iterable cannot be null");return new X(e=>{vt(e,n,()=>{let r=t[Symbol.asyncIterator]();vt(e,n,()=>{r.next().then(i=>{i.done?e.complete():e.next(i.value)})},0,!0)})})}function Ip(t,n){return Na(Sa(t),n)}function Mp(t,n){if(t!=null){if(va(t))return wp(t,n);if(ba(t))return Sp(t,n);if(_a(t))return Ep(t,n);if(Da(t))return Na(t,n);if(Ea(t))return xp(t,n);if(xa(t))return Ip(t,n)}throw Ca(t)}function Qt(t,n){return n?Mp(t,n):Ne(t)}function Xt(...t){let n=Sn(t);return Qt(t,n)}function Np(t){return t instanceof Date&&!isNaN(t)}function ft(t,n){return be((e,r)=>{let i=0;e.subscribe(Ee(r,o=>{r.next(t.call(n,o,i++))}))})}var{isArray:wv}=Array;function Ev(t,n){return wv(n)?t(...n):t(n)}function Ap(t){return ft(n=>Ev(t,n))}var{isArray:Sv}=Array,{getPrototypeOf:xv,prototype:Iv,keys:Mv}=Object;function Tp(t){if(t.length===1){let n=t[0];if(Sv(n))return{args:n,keys:null};if(Nv(n)){let e=Mv(n);return{args:e.map(r=>n[r]),keys:e}}}return{args:t,keys:null}}function Nv(t){return t&&typeof t=="object"&&xv(t)===Iv}function kp(t,n){return t.reduce((e,r,i)=>(e[r]=n[i],e),{})}function Rp(t,n,e,r,i,o,a,s){let l=[],d=0,c=0,u=!1,m=()=>{u&&!l.length&&!d&&n.complete()},p=_=>d<r?h(_):l.push(_),h=_=>{o&&n.next(_),d++;let I=!1;Ne(e(_,c++)).subscribe(Ee(n,V=>{i?.(V),o?p(V):n.next(V)},()=>{I=!0},void 0,()=>{if(I)try{for(d--;l.length&&d<r;){let V=l.shift();a?vt(n,a,()=>h(V)):h(V)}m()}catch(V){n.error(V)}}))};return t.subscribe(Ee(n,p,()=>{u=!0,m()})),()=>{s?.()}}function cd(t,n,e=1/0){return K(n)?cd((r,i)=>ft((o,a)=>n(r,o,i,a))(Ne(t(r,i))),e):(typeof n=="number"&&(e=n),be((r,i)=>Rp(r,i,t,e)))}function Aa(t=1/0){return cd(Rr,t)}function Op(){return Aa(1)}function ud(...t){return Op()(Qt(t,Sn(t)))}function fd(...t){let n=gp(t),{args:e,keys:r}=Tp(t),i=new X(o=>{let{length:a}=e;if(!a){o.complete();return}let s=new Array(a),l=a,d=a;for(let c=0;c<a;c++){let u=!1;Ne(e[c]).subscribe(Ee(o,m=>{u||(u=!0,d--),s[c]=m},()=>l--,void 0,()=>{(!l||!u)&&(d||o.next(r?kp(r,s):s),o.complete())}))}});return n?i.pipe(Ap(n)):i}function Fp(t=0,n,e=hp){let r=-1;return n!=null&&(ya(n)?e=n:r=n),new X(i=>{let o=Np(t)?+t-e.now():t;o<0&&(o=0);let a=0;return e.schedule(function(){i.closed||(i.next(a++),0<=r?this.schedule(void 0,r):i.complete())},o)})}function Jn(...t){let n=Sn(t),e=yp(t,1/0),r=t;return r.length?r.length===1?Ne(r[0]):Aa(e)(Qt(r,n)):Qn}function pt(t,n){return be((e,r)=>{let i=0;e.subscribe(Ee(r,o=>t.call(n,o,i++)&&r.next(o)))})}function Pp(t){return be((n,e)=>{let r=!1,i=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,r){r=!1;let d=i;i=null,e.next(d)}a&&e.complete()},l=()=>{o=null,a&&e.complete()};n.subscribe(Ee(e,d=>{r=!0,i=d,o||Ne(t(d)).subscribe(o=Ee(e,s,l))},()=>{a=!0,(!r||!o||o.closed)&&e.complete()}))})}function Ta(t,n=ld){return Pp(()=>Fp(t,n))}function pd(t){return t<=0?()=>Qn:be((n,e)=>{let r=0;n.subscribe(Ee(e,i=>{++r<=t&&(e.next(i),t<=r&&e.complete())}))})}function ka(t,n=Rr){return t=t??Av,be((e,r)=>{let i,o=!0;e.subscribe(Ee(r,a=>{let s=n(a);(o||!t(i,s))&&(o=!1,i=s,r.next(a))}))})}function Av(t,n){return t===n}function md(){return be((t,n)=>{let e,r=!1;t.subscribe(Ee(n,i=>{let o=e;e=i,r&&n.next([o,i]),r=!0}))})}function Lp(t={}){let{connector:n=()=>new S,resetOnError:e=!0,resetOnComplete:r=!0,resetOnRefCountZero:i=!0}=t;return o=>{let a,s,l,d=0,c=!1,u=!1,m=()=>{s?.unsubscribe(),s=void 0},p=()=>{m(),a=l=void 0,c=u=!1},h=()=>{let _=a;p(),_?.unsubscribe()};return be((_,I)=>{d++,!u&&!c&&m();let V=l=l??n();I.add(()=>{d--,d===0&&!u&&!c&&(s=hd(h,i))}),V.subscribe(I),!a&&d>0&&(a=new Kt({next:Z=>V.next(Z),error:Z=>{u=!0,m(),s=hd(p,e,Z),V.error(Z)},complete:()=>{c=!0,m(),s=hd(p,r),V.complete()}}),Ne(_).subscribe(a))})(o)}}function hd(t,n,...e){if(n===!0){t();return}if(n===!1)return;let r=new Kt({next:()=>{r.unsubscribe(),t()}});return Ne(n(...e)).subscribe(r)}function gd(t,n,e){let r,i=!1;return t&&typeof t=="object"?{bufferSize:r=1/0,windowTime:n=1/0,refCount:i=!1,scheduler:e}=t:r=t??1/0,Lp({connector:()=>new pa(r,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:i})}function yd(t){return pt((n,e)=>t<=e)}function xn(...t){let n=Sn(t);return be((e,r)=>{(n?ud(t,e,n):ud(t,e)).subscribe(r)})}function Qe(t){return be((n,e)=>{Ne(t).subscribe(Ee(e,()=>e.complete(),Fi)),!e.closed&&n.subscribe(e)})}var A=class extends Error{code;constructor(n,e){super(zi(n,e)),this.code=n}};function Tv(t){return`NG0${Math.abs(t)}`}function zi(t,n){return`${Tv(t)}${n?": "+n:""}`}function ce(t){for(let n in t)if(t[n]===ce)return n;throw Error("")}function zp(t,n){for(let e in n)Object.hasOwn(n,e)&&!Object.hasOwn(t,e)&&(t[e]=n[e])}function Ba(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(Ba).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let r=e.indexOf(`
`);return r>=0?e.slice(0,r):e}function ja(t,n){return t?n?`${t} ${n}`:t:n||""}var kv=ce({__forward_ref__:ce});function it(t){return t.__forward_ref__=it,t}function Ue(t){return Td(t)?t():t}function Td(t){return typeof t=="function"&&Object.hasOwn(t,kv)&&t.__forward_ref__===it}function le(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function ge(t){return{providers:t.providers||[],imports:t.imports||[]}}function Ha(t){return Rv(t,za)}function Rv(t,n){return Object.hasOwn(t,n)&&t[n]||null}function Ov(t){let n=t?.[za]??null;return n||null}function _d(t){return t&&Object.hasOwn(t,Oa)?t[Oa]:null}var za=ce({\u0275prov:ce}),Oa=ce({\u0275inj:ce}),b=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=le({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function kd(t){return t&&!!t.\u0275providers}var Ui=ce({\u0275cmp:ce}),$i=ce({\u0275dir:ce}),Rd=ce({\u0275pipe:ce});var Bi=ce({\u0275fac:ce}),or=ce({__NG_ELEMENT_ID__:ce}),Vp=ce({__NG_ENV_ID__:ce});function In(t){return Od(t,"@Component"),t[Ui]||null}function Ua(t){return Od(t,"@Directive"),t[$i]||null}function Up(t){return Od(t,"@Pipe"),t[Rd]||null}function Od(t,n){if(t==null)throw new A(-919,!1)}function Dt(t){return typeof t=="string"?t:t==null?"":String(t)}var $p=ce({ngErrorCode:ce}),Fv=ce({ngErrorMessage:ce}),Pv=ce({ngTokenPath:ce});function Fd(t,n){return Gp("",-200,n)}function $a(t,n){throw new A(-201,!1)}function Gp(t,n,e){let r=new A(n,t);return r[$p]=n,r[Fv]=t,e&&(r[Pv]=e),r}function Lv(t){return t[$p]}var vd;function Wp(){return vd}function mt(t){let n=vd;return vd=t,n}function Pd(t,n,e){let r=Ha(t);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(e&8)return null;if(n!==void 0)return n;$a(t,"")}var Vv={},er=Vv,Bv="__NG_DI_FLAG__",Dd=class{injector;constructor(n){this.injector=n}retrieve(n,e){let r=tr(e)||0;try{return this.injector.get(n,r&8?null:er,r)}catch(i){if(Nr(i))return i;throw i}}};function jv(t,n=0){let e=aa();if(e===void 0)throw new A(-203,!1);if(e===null)return Pd(t,void 0,n);{let r=Hv(n),i=e.retrieve(t,r);if(Nr(i)){if(r.optional)return null;throw i}return i}}function U(t,n=0){return(Wp()||jv)(Ue(t),n)}function f(t,n){return U(t,tr(n))}function tr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function Hv(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Cd(t){let n=[];for(let e=0;e<t.length;e++){let r=Ue(t[e]);if(Array.isArray(r)){if(r.length===0)throw new A(900,!1);let i,o=0;for(let a=0;a<r.length;a++){let s=r[a],l=zv(s);typeof l=="number"?l===-1?i=s.token:o|=l:i=s}n.push(U(i,o))}else n.push(U(r))}return n}function zv(t){return t[Bv]}function nr(t,n){let e=Object.hasOwn(t,Bi);return e?t[Bi]:null}function qp(t,n,e){if(t.length!==n.length)return!1;for(let r=0;r<t.length;r++){let i=t[r],o=n[r];if(e&&(i=e(i),o=e(o)),o!==i)return!1}return!0}function Yp(t){return t.flat(Number.POSITIVE_INFINITY)}function Ga(t,n){t.forEach(e=>Array.isArray(e)?Ga(e,n):n(e))}function Ld(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function Gi(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function Zp(t,n){let e=[];for(let r=0;r<t;r++)e.push(n);return e}function Kp(t,n,e,r){let i=t.length;if(i==n)t.push(e,r);else if(i===1)t.push(r,t[0]),t[0]=e;else{for(i--,t.push(t[i-1],t[i]);i>n;){let o=i-2;t[i]=t[o],i--}t[n]=e,t[n+1]=r}}function Wa(t,n,e){let r=Lr(t,n);return r>=0?t[r|1]=e:(r=~r,Kp(t,r,n,e)),r}function qa(t,n){let e=Lr(t,n);if(e>=0)return t[e|1]}function Lr(t,n){return Uv(t,n,1)}function Uv(t,n,e){let r=0,i=t.length>>e;for(;i!==r;){let o=r+(i-r>>1),a=t[o<<e];if(n===a)return o<<e;a>n?i=o:r=o+1}return~(i<<e)}var Mn={},Xe=[],Vr=new b(""),Vd=new b("",-1),Bd=new b(""),Pr=class{get(n,e=er){if(e===er){let i=Gp("",-201);throw i.name="\u0275NotFound",i}return e}};function Br(t){return{\u0275providers:t}}function Qp(t){return Br([{provide:Vr,multi:!0,useValue:t}])}function Xp(...t){return{\u0275providers:jd(!0,t),\u0275fromNgModule:!0}}function jd(t,...n){let e=[],r=new Set,i,o=a=>{e.push(a)};return Ga(n,a=>{let s=a;Fa(s,o,[],r)&&(i||=[],i.push(s))}),i!==void 0&&Jp(i,o),e}function Jp(t,n){for(let e=0;e<t.length;e++){let{ngModule:r,providers:i}=t[e];Hd(i,o=>{n(o,r)})}}function Fa(t,n,e,r){if(t=Ue(t),!t)return!1;let i=null,o=_d(t),a=!o&&In(t);if(!o&&!a){let l=t.ngModule;if(o=_d(l),o)i=l;else return!1}else{if(a&&!a.standalone)return!1;i=t}let s=r.has(i);if(a){if(s)return!1;if(r.add(i),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let d of l)Fa(d,n,e,r)}}else if(o){if(o.imports!=null&&!s){r.add(i);let d;Ga(o.imports,c=>{Fa(c,n,e,r)&&(d||=[],d.push(c))}),d!==void 0&&Jp(d,n)}if(!s){let d=nr(i)||(()=>new i);n({provide:i,useFactory:d,deps:Xe},i),n({provide:Bd,useValue:i,multi:!0},i),n({provide:Vr,useValue:()=>U(i),multi:!0},i)}let l=o.providers;if(l!=null&&!s){let d=t;Hd(l,c=>{n(c,d)})}}else return!1;return i!==t&&t.providers!==void 0}function Hd(t,n){for(let e of t)kd(e)&&(e=e.\u0275providers),Array.isArray(e)?Hd(e,n):n(e)}var $v=ce({provide:String,useValue:ce});function em(t){return t!==null&&typeof t=="object"&&$v in t}function Gv(t){return!!(t&&t.useExisting)}function Wv(t){return!!(t&&t.useFactory)}function rr(t){return typeof t=="function"}function tm(t){return!!t.useClass}var Wi=new b(""),Ra={},Bp={},bd;function jr(){return bd===void 0&&(bd=new Pr),bd}var $e=class{},ir=class extends $e{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,r,i){super(),this.parent=e,this.source=r,this.scopes=i,Ed(n,a=>this.processProvider(a)),this.records.set(Vd,Fr(void 0,this)),i.has("environment")&&this.records.set($e,Fr(void 0,this));let o=this.records.get(Wi);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(Bd,Xe,{self:!0}))}retrieve(n,e){let r=tr(e)||0;try{return this.get(n,er,r)}catch(i){if(Nr(i))return i;throw i}}destroy(){Vi(this),this._destroyed=!0;let n=w(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of e)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),w(n)}}onDestroy(n){return Vi(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){Vi(this);let e=Bt(this),r=mt(void 0),i;try{return n()}finally{Bt(e),mt(r)}}get(n,e=er,r){if(Vi(this),Object.hasOwn(n,Vp))return n[Vp](this);let i=tr(r),o,a=Bt(this),s=mt(void 0);try{if(!(i&4)){let d=this.records.get(n);if(d===void 0){let c=Qv(n)&&Ha(n);c&&this.injectableDefInScope(c)?d=Fr(wd(n),Ra):d=null,this.records.set(n,d)}if(d!=null)return this.hydrate(n,d,i)}let l=i&2?jr():this.parent;return e=i&8&&e===er?null:e,l.get(n,e)}catch(l){let d=Lv(l);throw d===-200||d===-201?new A(d,null):l}finally{mt(s),Bt(a)}}resolveInjectorInitializers(){let n=w(null),e=Bt(this),r=mt(void 0),i;try{let o=this.get(Vr,Xe,{self:!0});for(let a of o)a()}finally{Bt(e),mt(r),w(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=Ue(n);let e=rr(n)?n:Ue(n&&n.provide),r=Yv(n);if(!rr(n)&&n.multi===!0){let i=this.records.get(e);i||(i=Fr(void 0,Ra,!0),i.factory=()=>Cd(i.multi),this.records.set(e,i)),e=n,i.multi.push(n)}this.records.set(e,r)}hydrate(n,e,r){let i=w(null);try{if(e.value===Bp)throw Fd("");return e.value===Ra&&(e.value=Bp,e.value=e.factory(void 0,r)),typeof e.value=="object"&&e.value&&Kv(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{w(i)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=Ue(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function wd(t){let n=Ha(t),e=n!==null?n.factory:nr(t);if(e!==null)return e;if(t instanceof b)throw new A(-204,!1);if(t instanceof Function)return qv(t);throw new A(-204,!1)}function qv(t){if(t.length>0)throw new A(-204,!1);let e=Ov(t);return e!==null?()=>e.factory(t):()=>new t}function Yv(t){if(em(t))return Fr(void 0,t.useValue);{let n=zd(t);return Fr(n,Ra)}}function zd(t,n,e){let r;if(rr(t)){let i=Ue(t);return nr(i)||wd(i)}else if(em(t))r=()=>Ue(t.useValue);else if(Wv(t))r=()=>t.useFactory(...Cd(t.deps||[]));else if(Gv(t))r=(i,o)=>U(Ue(t.useExisting),o!==void 0&&o&8?8:void 0);else{let i=Ue(t&&(t.useClass||t.provide));if(Zv(t))r=()=>new i(...Cd(t.deps));else return nr(i)||wd(i)}return r}function Vi(t){if(t.destroyed)throw new A(-205,!1)}function Fr(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function Zv(t){return!!t.deps}function Kv(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function Qv(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function Ed(t,n){for(let e of t)Array.isArray(e)?Ed(e,n):e&&kd(e)?Ed(e.\u0275providers,n):n(e)}function Ya(t,n){let e;t instanceof ir?(Vi(t),e=t):e=new Dd(t);let r,i=Bt(e),o=mt(void 0);try{return n()}finally{Bt(i),mt(o)}}function nm(){return Wp()!==void 0||aa()!=null}var Rt=0,M=1,T=2,Se=3,Ct=4,Be=5,Nn=6,Hr=7,xe=8,Ht=9,zt=10,ue=11,zr=12,Ud=13,ar=14,Ge=15,rn=16,sr=17,Ut=18,qi=19,$d=20,Jt=21,Za=22,en=23,ht=24,lr=25,rm=26,Ur=27,Ae=28,im=1,Gd=6,An=7,Yi=8,dr=9,Ie=10;function on(t){return Array.isArray(t)&&typeof t[im]=="object"}function wt(t){return Array.isArray(t)&&t[im]===!0}function Wd(t){return(t.flags&4)!==0}function an(t){return t.componentOffset>-1}function Zi(t){return(t.flags&1)===1}function sn(t){return!!t.template}function $r(t){return(t[T]&512)!==0}function cr(t){return(t[T]&256)===256}var Ki="svg",qd="math";function We(t){for(;Array.isArray(t);)t=t[Rt];return t}function Yd(t,n){return We(n[t])}function Et(t,n){return We(n[t.index])}function Ka(t,n){return t.data[n]}function om(t,n){return t[n]}function St(t,n){let e=n[t];return on(e)?e:e[Rt]}function am(t){return(t[T]&4)===4}function Qa(t){return(t[T]&128)===128}function sm(t){return wt(t[Se])}function xt(t,n){return n==null?null:t[n]}function Zd(t){t[sr]=0}function Kd(t){t[T]&1024||(t[T]|=1024,Qa(t)&&ur(t))}function lm(t,n){for(;t>0;)n=n[ar],t--;return n}function Qi(t){return!!(t[T]&5120||t[ht]?.dirty)}function Xa(t){t[zt].changeDetectionScheduler?.notify(8),t[T]&64&&(t[T]|=1024),Qi(t)&&ur(t)}function ur(t){t[zt].changeDetectionScheduler?.notify(0);let n=tn(t);for(;n!==null&&!(n[T]&4096||(n[T]|=4096,!Qa(n)));)n=tn(n)}function Ja(t,n){if(cr(t))throw new A(911,!1);t[Jt]===null&&(t[Jt]=[]),t[Jt].push(n)}function dm(t,n){if(t[Jt]===null)return;let e=t[Jt].indexOf(n);e!==-1&&t[Jt].splice(e,1)}function tn(t){let n=t[Se];return wt(n)?n[Se]:n}function Qd(t){return t[Hr]??=[]}function Xd(t){return t.cleanup??=[]}function cm(t,n,e,r){let i=Qd(n);i.push(e),t.firstCreatePass&&Xd(t).push(r,i.length-1)}var B={lFrame:Dm(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Sd=!1;function um(){return B.lFrame.elementDepthCount}function fm(){B.lFrame.elementDepthCount++}function Jd(){B.lFrame.elementDepthCount--}function ec(){return B.bindingsEnabled}function tc(){return B.skipHydrationRootTNode!==null}function nc(t){return B.skipHydrationRootTNode===t}function rc(){B.skipHydrationRootTNode=null}function R(){return B.lFrame.lView}function De(){return B.lFrame.tView}function ot(t){return B.lFrame.contextLView=t,t[xe]}function at(t){return B.lFrame.contextLView=null,t}function je(){let t=ic();for(;t!==null&&t.type===64;)t=t.parent;return t}function ic(){return B.lFrame.currentTNode}function pm(){let t=B.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function Gr(t,n){let e=B.lFrame;e.currentTNode=t,e.isParent=n}function oc(){return B.lFrame.isParent}function ac(){B.lFrame.isParent=!1}function mm(){return B.lFrame.contextLView}function sc(){return Sd}function ji(t){let n=Sd;return Sd=t,n}function es(){return B.lFrame.bindingIndex}function hm(t){return B.lFrame.bindingIndex=t}function Tn(){return B.lFrame.bindingIndex++}function Wr(t){let n=B.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function gm(){return B.lFrame.inI18n}function ym(t,n){let e=B.lFrame;e.bindingIndex=e.bindingRootIndex=t,ts(n)}function bm(){return B.lFrame.currentDirectiveIndex}function ts(t){B.lFrame.currentDirectiveIndex=t}function _m(t){let n=B.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function ns(){return B.lFrame.currentQueryIndex}function Xi(t){B.lFrame.currentQueryIndex=t}function Xv(t){let n=t[M];return n.type===2?n.declTNode:n.type===1?t[Be]:null}function lc(t,n,e){if(e&4){let i=n,o=t;for(;i=i.parent,i===null&&!(e&1);)if(i=Xv(o),i===null||(o=o[ar],i.type&10))break;if(i===null)return!1;n=i,t=o}let r=B.lFrame=vm();return r.currentTNode=n,r.lView=t,!0}function rs(t){let n=vm(),e=t[M];B.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function vm(){let t=B.lFrame,n=t===null?null:t.child;return n===null?Dm(t):n}function Dm(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function Cm(){let t=B.lFrame;return B.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var dc=Cm;function is(){let t=Cm();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function wm(t){return(B.lFrame.contextLView=lm(t,B.lFrame.contextLView))[xe]}function It(){return B.lFrame.selectedIndex}function kn(t){B.lFrame.selectedIndex=t}function Ji(){let t=B.lFrame;return Ka(t.tView,t.selectedIndex)}function fr(){B.lFrame.currentNamespace=Ki}function eo(){Jv()}function Jv(){B.lFrame.currentNamespace=null}function cc(){return B.lFrame.currentNamespace}var Em=!0;function os(){return Em}function as(t){Em=t}function xd(t,n=null,e=null,r){let i=Sm(t,n,e,r);return i.resolveInjectorInitializers(),i}function Sm(t,n=null,e=null,r,i=new Set){let o=[e||Xe,Xp(t)],a;return new ir(o,n||jr(),a||null,i)}var j=class t{static THROW_IF_NOT_FOUND=er;static NULL=new Pr;static create(n,e){if(Array.isArray(n))return xd({name:""},e,n,"");{let r=n.name??"";return xd({name:r},n.parent,n.providers,r)}}static \u0275prov=le({token:t,providedIn:"any",factory:()=>U(Vd)});static __NG_ELEMENT_ID__=-1},P=new b(""),rt=class{static __NG_ELEMENT_ID__=eD;static __NG_ENV_ID__=n=>n},Pa=class extends rt{_lView;constructor(n){super(),this._lView=n}get destroyed(){return cr(this._lView)}onDestroy(n){let e=this._lView;return Ja(e,n),()=>dm(e,n)}};function eD(){return new Pa(R())}var xm=!1,Im=new b(""),qr=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Kn(!1);debugTaskTracker=f(Im,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new X(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=le({token:t,providedIn:"root",factory:()=>new t})}return t})(),Id=class extends S{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,nm()&&(this.destroyRef=f(rt,{optional:!0})??void 0,this.pendingTasks=f(qr,{optional:!0})??void 0)}emit(n){let e=w(null);try{super.next(n)}finally{w(e)}}subscribe(n,e,r){let i=n,o=e||(()=>null),a=r;if(n&&typeof n=="object"){let l=n;i=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),i&&(i=this.wrapInTimeout(i)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:i,error:o,complete:a});return n instanceof Q&&n.add(s),s}wrapInTimeout(n){return e=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},E=Id;function La(...t){}function uc(t){let n,e;function r(){t=La;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch{}}return n=setTimeout(()=>{t(),r()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),r()})),()=>r()}function Mm(t){return queueMicrotask(()=>t()),()=>{t=La}}var Nm="isAngularZone",x=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new E(!1);onMicrotaskEmpty=new E(!1);onStable=new E(!1);onError=new E(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:i=!1,scheduleInRootZone:o=xm}=n;if(typeof Zone>"u")throw new A(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!i&&r,a.shouldCoalesceRunChangeDetection=i,a.callbackScheduled=!1,a.scheduleInRootZone=o,rD(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Nm)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new A(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new A(909,!1)}run(n,e,r){return this._inner.run(n,e,r)}runTask(n,e,r,i){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+i,n,tD,La,La);try{return o.runTask(a,e,r)}finally{o.cancelTask(a)}}runGuarded(n,e,r){return this._inner.runGuarded(n,e,r)}runOutsideAngular(n){return this._outer.run(n)}},tD={};function fc(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function nD(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){uc(()=>{t.callbackScheduled=!1,Md(t),t.isCheckStableRunning=!0,fc(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),Md(t)}function rD(t){let n=()=>{nD(t)};t._inner=t._inner.fork({name:"angular",properties:{[Nm]:!0},onInvokeTask:(e,r,i,o,a,s)=>{if(iD(s))return e.invokeTask(i,o,a,s);try{return jp(t),e.invokeTask(i,o,a,s)}finally{(t.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),Hp(t)}},onInvoke:(e,r,i,o,a,s,l)=>{try{return jp(t),e.invoke(i,o,a,s,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!oD(s)&&n(),Hp(t)}},onHasTask:(e,r,i,o)=>{e.hasTask(i,o),r===i&&(o.change=="microTask"?(t._hasPendingMicrotasks=o.microTask,Md(t),fc(t)):o.change=="macroTask"&&(t.hasPendingMacrotasks=o.macroTask))},onHandleError:(e,r,i,o)=>(e.handleError(i,o),t.runOutsideAngular(()=>t.onError.emit(o)),!1)})}function Md(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function jp(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function Hp(t){t._nesting--,fc(t)}var Hi=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new E;onMicrotaskEmpty=new E;onStable=new E;onError=new E;run(n,e,r){return n.apply(e,r)}runGuarded(n,e,r){return n.apply(e,r)}runOutsideAngular(n){return n()}runTask(n,e,r,i){return n.apply(e,r)}};function iD(t){return Am(t,"__ignore_ng_zone__")}function oD(t){return Am(t,"__scheduler_tick__")}function Am(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var jt=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function Tm(t){return aD(t)?t:new Nd(t)}function aD(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Nd=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},Rn=new b("",{factory:()=>{let t=f(x),n=f($e),e=!1,r;return i=>{t.runOutsideAngular(()=>{n.destroyed&&!r?e?console.error("ERROR",i):setTimeout(()=>{throw i}):(r??=n.get(jt),r.handleError(i))})}}}),km={provide:Vr,useValue:()=>{let t=f(jt,{optional:!0})},multi:!0},sD=new b("",{factory:()=>{let t=f(P).defaultView;if(!t)return;let n=f(Rn),e=o=>{n(o.reason),o.preventDefault()},r=o=>{o.error?n(o.error):n(new Error(o.message,{cause:o})),o.preventDefault()},i=()=>{t.addEventListener("unhandledrejection",e),t.addEventListener("error",r)};typeof Zone<"u"?Zone.root.run(i):i(),f(rt).onDestroy(()=>{t.removeEventListener("error",r),t.removeEventListener("unhandledrejection",e)})}});function pc(){return Br([Qp(()=>{f(sD)})])}function F(t,n){let[e,r,i]=Ql(t,n?.equal),o=e,a=o[Ve];return o.set=r,o.update=i,o.asReadonly=Rm.bind(o),o}function Rm(){let t=this[Ve];if(t.readonlyFn===void 0){let n=()=>this();n[Ve]=t,t.readonlyFn=n}return t.readonlyFn}var ln=new b("",{factory:()=>lD}),lD="ng";var ss=new b(""),pr=new b("",{providedIn:"platform",factory:()=>"unknown"}),to=new b(""),mr=new b("",{factory:()=>f(P).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var Yr=(()=>{class t{view;node;constructor(e,r){this.view=e,this.node=r}static __NG_ELEMENT_ID__=dD}return t})();function dD(){return new Yr(R(),je())}var nn=class{},no=new b("",{factory:()=>!0});var mc=new b(""),ls=(()=>{class t{static \u0275prov=le({token:t,providedIn:"root",factory:()=>new Ad})}return t})(),Ad=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,r=this.queues.get(e);r.has(n)&&(r.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let r=this.queues.get(e);r.has(n)||r.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,r]of this.queues)e===null?n||=this.flushQueue(r):n||=e.run(()=>this.flushQueue(r));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let r of n)r.dirty&&(this.dirtyEffectCount--,e=!0,r.run());return e}},Va=class{constructor(n){this[Ve]=n}destroy(){this[Ve].destroy()}};function dn(t,n){let e=n?.injector??f(j),r=n?.manualCleanup!==!0?e.get(rt):null,i,o=e.get(Yr,null,{optional:!0}),a=e.get(nn);return o!==null?(i=Fm(o.view,a,t),r instanceof Pa&&r._lView===o.view&&(r=null)):i=fD(t,e.get(ls),a),i.injector=e,r!==null&&(i.onDestroyFns=[r.onDestroy(()=>i.destroy())]),new Va(i)}var Om=W(C({},Jl),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=ji(!1);try{ed(this)}finally{ji(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=w(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],w(t)}}}),cD=W(C({},Om),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(En(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),uD=W(C({},Om),{consumerMarkedDirty(){this.view[T]|=4096,ur(this.view),this.notifier.notify(13)},destroy(){if(En(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[en]?.delete(this)}});function Fm(t,n,e){let r=Object.create(uD);return r.view=t,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=n,r.userFn=e,r.fn=Pm(r,e),t[en]??=new Set,t[en].add(r),r.consumerMarkedDirty(r),r}function fD(t,n,e){let r=Object.create(cD);return r.userFn=t,r.fn=Pm(r,t),r.scheduler=n,r.notifier=e,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Pm(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function $t(t){return typeof t=="function"&&t[Ve]!==void 0}function ds(t){return $t(t)&&typeof t.set=="function"}var tu=Symbol("InputSignalNode#UNSET"),mh=W(C({},Mr),{transformFn:void 0,applyValueToInputSignal(t,n){Wn(t,n)}});function mo(t){return{toString:t}.toString()}var J=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(J||{}),gs=class{previousValue;currentValue;firstChange;constructor(n,e,r){this.previousValue=n,this.currentValue=e,this.firstChange=r}isFirstChange(){return this.firstChange}};function hh(t,n,e,r){n!==null?n.applyValueToInputSignal(n,r):t[e]=r}var gh=null,Le=(()=>{gh=Lm;let t=()=>Lm;return t.ngInherit=!0,t})();function ND(){return gh}function Lm(t){return t.type.prototype.ngOnChanges&&(t.setInput=TD),AD}function AD(){let t=yh(this),n=t?.current;if(n){let e=t.previous;if(e===Mn)t.previous=n;else for(let r in n)e[r]=n[r];t.current=null,this.ngOnChanges(n)}}function TD(t,n,e,r,i){let o=this.declaredInputs[r],a=yh(t)||kD(t,{previous:Mn,current:null}),s=a.current||(a.current={}),l=a.previous,d=l[o];s[o]=new gs(d&&d.currentValue,e,l===Mn),hh(t,n,i,e)}var xc="__ngSimpleChanges__";function yh(t){return Object.hasOwn(t,xc)&&t[xc]||null}function kD(t,n){return t[xc]=n}var Vm=[];var de=function(t,n=null,e){for(let r=0;r<Vm.length;r++){let i=Vm[r];i(t,n,e)}};function RD(t,n,e){let{ngOnChanges:r,ngOnInit:i,ngDoCheck:o}=n.type.prototype;if(r){let a=ND()(n);(e.preOrderHooks??=[]).push(t,a),(e.preOrderCheckHooks??=[]).push(t,a)}i&&(e.preOrderHooks??=[]).push(0-t,i),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function bh(t,n){for(let e=n.directiveStart,r=n.directiveEnd;e<r;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:d,ngOnDestroy:c}=o;a&&(t.contentHooks??=[]).push(-e,a),s&&((t.contentHooks??=[]).push(e,s),(t.contentCheckHooks??=[]).push(e,s)),l&&(t.viewHooks??=[]).push(-e,l),d&&((t.viewHooks??=[]).push(e,d),(t.viewCheckHooks??=[]).push(e,d)),c!=null&&(t.destroyHooks??=[]).push(e,c)}}function us(t,n,e){_h(t,n,3,e)}function fs(t,n,e,r){(t[T]&3)===e&&_h(t,n,e,r)}function hc(t,n){let e=t[T];(e&3)===n&&(e&=8191,e+=1,t[T]=e)}function _h(t,n,e,r){let i=r!==void 0?t[sr]&65535:0,o=r??-1,a=n.length-1,s=0;for(let l=i;l<a;l++)if(typeof n[l+1]=="number"){if(s=n[l],r!=null&&s>=r)break}else n[l]<0&&(t[sr]+=65536),(s<o||o==-1)&&(OD(t,e,n,l),t[sr]=(t[sr]&4294901760)+l+2),l++}function Bm(t,n){de(J.LifecycleHookStart,t,n);let e=w(null);try{n.call(t)}finally{w(e),de(J.LifecycleHookEnd,t,n)}}function OD(t,n,e,r){let i=e[r]<0,o=e[r+1],a=i?-e[r]:e[r],s=t[a];i?t[T]>>13<t[sr]>>16&&(t[T]&3)===n&&(t[T]+=8192,Bm(s,o)):Bm(s,o)}var Kr=-1,gr=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,r,i){this.factory=n,this.name=i,this.canSeeViewProviders=e,this.injectImpl=r}};function FD(t){return(t.flags&8)!==0}function PD(t){return(t.flags&16)!==0}function LD(t,n,e){let r=0;for(;r<e.length;){let i=e[r];if(typeof i=="number"){if(i!==0)break;r++;let o=e[r++],a=e[r++],s=e[r++];t.setAttribute(n,a,s,o)}else{let o=i,a=e[++r];VD(o)?t.setProperty(n,o,a):t.setAttribute(n,o,a),r++}}return r}function vh(t){return t===3||t===4||t===6}function VD(t){return t.charCodeAt(0)===64}function Qr(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let r=0;r<n.length;r++){let i=n[r];typeof i=="number"?e=i:e===0||(e===-1||e===2?jm(t,e,i,null,n[++r]):jm(t,e,i,null,null))}}return t}function jm(t,n,e,r,i){let o=0,a=t.length;if(n===-1)a=-1;else for(;o<t.length;){let s=t[o++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=o-1;break}}}for(;o<t.length;){let s=t[o];if(typeof s=="number")break;if(s===e){i!==null&&(t[o+1]=i);return}o++,i!==null&&o++}a!==-1&&(t.splice(a,0,n),o=a+1),t.splice(o++,0,e),i!==null&&t.splice(o++,0,i)}function Dh(t){return t!==Kr}function ys(t){return t&1048575}function BD(t){return t>>20}function bs(t,n){let e=BD(t),r=n;for(;e>0;)r=r[ar],e--;return r}var Ic=!0;function Hm(t){let n=Ic;return Ic=t,n}var jD=256,Ch=jD-1,wh=5,HD=0,Gt={};function zD(t,n,e){let r;typeof e=="string"?r=e.charCodeAt(0)||0:Object.hasOwn(e,or)&&(r=e[or]),r==null&&(r=e[or]=HD++);let i=r&Ch,o=1<<i;n.data[t+(i>>wh)]|=o}function _s(t,n){let e=Eh(t,n);if(e!==-1)return e;let r=n[M];r.firstCreatePass&&(t.injectorIndex=n.length,gc(r.data,t),gc(n,null),gc(r.blueprint,null));let i=nu(t,n),o=t.injectorIndex;if(Dh(i)){let a=ys(i),s=bs(i,n),l=s[M].data;for(let d=0;d<8;d++)n[o+d]=s[a+d]|l[a+d]}return n[o+8]=i,o}function gc(t,n){t.push(0,0,0,0,0,0,0,0,n)}function Eh(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function nu(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,r=null,i=n;for(;i!==null;){if(r=Nh(i),r===null)return Kr;if(e++,i=i[ar],r.injectorIndex!==-1)return r.injectorIndex|e<<20}return Kr}function Mc(t,n,e){zD(t,n,e)}function UD(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let r=e.length,i=0;for(;i<r;){let o=e[i];if(vh(o))break;if(o===0)i=i+2;else if(typeof o=="number")for(i++;i<r&&typeof e[i]=="string";)i++;else{if(o===n)return e[i+1];i=i+2}}}return null}function Sh(t,n,e){if(e&8||t!==void 0)return t;$a(n,"NodeInjector")}function xh(t,n,e,r){if(e&8&&r===void 0&&(r=null),(e&3)===0){let i=t[Ht],o=mt(void 0);try{return i?i.get(n,r,e&8):Pd(n,r,e&8)}finally{mt(o)}}return Sh(r,n,e)}function Ih(t,n,e,r=0,i){if(t!==null){if(n[T]&2048&&!(r&2)){let a=qD(t,n,e,r,Gt);if(a!==Gt)return a}let o=Mh(t,n,e,r,Gt);if(o!==Gt)return o}return xh(n,e,r,i)}function Mh(t,n,e,r,i){let o=GD(e);if(typeof o=="function"){if(!lc(n,t,r))return r&1?Sh(i,e,r):xh(n,e,r,i);try{let a;if(a=o(r),a==null&&!(r&8))$a(e);else return a}finally{dc()}}else if(typeof o=="number"){let a=null,s=Eh(t,n),l=Kr,d=r&1?n[Ge][Be]:null;for((s===-1||r&4)&&(l=s===-1?nu(t,n):n[s+8],l===Kr||!Um(r,!1)?s=-1:(a=n[M],s=ys(l),n=bs(l,n)));s!==-1;){let c=n[M];if(zm(o,s,c.data)){let u=$D(s,n,e,a,r,d);if(u!==Gt)return u}l=n[s+8],l!==Kr&&Um(r,n[M].data[s+8]===d)&&zm(o,s,n)?(a=c,s=ys(l),n=bs(l,n)):s=-1}}return i}function $D(t,n,e,r,i,o){let a=n[M],s=a.data[t+8],l=r==null?an(s)&&Ic:r!=a&&(s.type&3)!==0,d=i&1&&o===s,c=ps(s,a,e,l,d);return c!==null?oo(n,a,c,s,i):Gt}function ps(t,n,e,r,i){let o=t.providerIndexes,a=n.data,s=o&1048575,l=t.directiveStart,d=t.directiveEnd,c=o>>20,u=r?s:s+c,m=i?s+c:d;for(let p=u;p<m;p++){let h=a[p];if(p<l&&e===h||p>=l&&h.type===e)return p}if(i){let p=a[l];if(p&&sn(p)&&p.type===e)return l}return null}function oo(t,n,e,r,i){let o=t[e],a=n.data;if(o instanceof gr){let s=o;if(s.resolving)throw Fd("");let l=Hm(s.canSeeViewProviders);s.resolving=!0;let d=a[e].type||a[e],c,u=s.injectImpl?mt(s.injectImpl):null,m=lc(t,r,0),p=w(null);try{o=t[e]=s.factory(void 0,i,a,t,r),n.firstCreatePass&&e>=r.directiveStart&&RD(e,a[e],n)}finally{w(p),u!==null&&mt(u),Hm(l),s.resolving=!1,dc()}}return o}function GD(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=Object.hasOwn(t,or)?t[or]:void 0;return typeof n=="number"?n>=0?n&Ch:WD:n}function zm(t,n,e){let r=1<<t;return!!(e[n+(t>>wh)]&r)}function Um(t,n){return!(t&2)&&!(t&1&&n)}var cn=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,r){return Ih(this._tNode,this._lView,n,tr(r),e)}};function WD(){return new cn(je(),R())}function dt(t){return mo(()=>{let n=t.prototype.constructor,e=n[Bi]||Nc(n),r=Object.prototype,i=Object.getPrototypeOf(t.prototype).constructor;for(;i&&i!==r;){let o=i[Bi]||Nc(i);if(o&&o!==e)return o;i=Object.getPrototypeOf(i)}return o=>new o})}function Nc(t){return Td(t)?()=>{let n=Nc(Ue(t));return n&&n()}:nr(t)}function qD(t,n,e,r,i){let o=t,a=n,s=r&1?n[Ge][Be]:null;for(;o!==null&&a!==null&&a[T]&2048&&!$r(a);){let l=Mh(o,a,e,r|2,Gt);if(l!==Gt)return l;if(r&=-5,r&1&&o===s)return i;let d=o.parent;if(!d){let c=a[$d];if(c){let u=c.get(e,Gt,r);if(u!==Gt)return u}d=Nh(a),a=a[ar]}o=d}return i}function Nh(t){let n=t[M],e=n.type;return e===2?n.declTNode:e===1?t[Be]:null}function ru(t){return UD(je(),t)}function N(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}function YD(){return ni(je(),R())}function ni(t,n){return new k(Et(t,n))}var k=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=YD}return t})();function Ah(t){return t instanceof k?t.nativeElement:t}function ZD(){return this._results[Symbol.iterator]()}var vs=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new S}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let r=Yp(n);(this._changesDetected=!qp(this._results,r,e))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=ZD};function KD(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw QD(n);return n}function QD(t){return new Error(`Action failed because the element is clobbered: ${t.outerHTML}`)}function Th(t){return(t.flags&128)===128}var iu=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(iu||{}),kh=new Map,XD=0;function JD(){return XD++}function eC(t){kh.set(t[qi],t)}function Ac(t){kh.delete(t[qi])}var $m="__ngContext__";function Xr(t,n){on(n)?(t[$m]=n[qi],eC(n)):t[$m]=n}function Rh(t){return Fh(t[zr])}function Oh(t){return Fh(t[Ct])}function Fh(t){for(;t!==null&&!wt(t);)t=t[Ct];return t}var Tc;function ou(t){Tc=t}function Ph(){if(Tc!==void 0)return Tc;if(typeof document<"u")return document;throw new A(210,!1)}var Lh="r";var Vh="di";var Bh=!1,jh=new b("",{factory:()=>Bh});var Gm=new WeakMap;function tC(t,n){if(t==null||typeof t!="object")return;let e=Gm.get(t);e||(e=new WeakSet,Gm.set(t,e)),e.add(n)}var nC=(t,n,e,r)=>{};function rC(t,n,e,r){nC(t,n,e,r)}function As(t){return(t.flags&32)===32}var iC=()=>null;function kc(t,n,e=!1){return iC(t,n,e)}function Hh(t,n){let e=t.contentQueries;if(e!==null){let r=w(null);try{for(let i=0;i<e.length;i+=2){let o=e[i],a=e[i+1];if(a!==-1){let s=t.data[a];Xi(o),s.contentQueries(2,n[a],a)}}}finally{w(r)}}}function Rc(t,n,e){Xi(0);let r=w(null);try{n(t,e)}finally{w(r)}}function zh(t,n,e){if(Wd(n)){let r=w(null);try{let i=n.directiveStart,o=n.directiveEnd;for(let a=i;a<o;a++){let s=t.data[a];if(s.contentQueries){let l=e[a];s.contentQueries(1,l,a)}}}finally{w(r)}}}var Pt=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(Pt||{}),Oc=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}};function ao(t){return t instanceof Oc?t.changingThisBreaksApplicationSecurity:t}var oC={"http://www.w3.org/2000/svg":Ki,"http://www.w3.org/1998/Math/MathML":qd};function aC(t,n){return t.createText(n)}function sC(t,n,e){t.setValue(n,e)}function Uh(t,n,e){return t.createElement(n,e)}function hr(t,n,e,r,i){t.insertBefore(n,e,r,i)}function $h(t,n,e){t.appendChild(n,e)}function Wm(t,n,e,r,i){r!==null?hr(t,n,e,r,i):$h(t,n,e)}function Gh(t,n,e,r){t.removeChild(null,n,e,r)}function lC(t,n,e,r,i,o,a){if(o==null)a?.(o,r||"",i),t.removeAttribute(n,i,e);else{let s=a==null?Dt(o):a(o,r||"",i);t.setAttribute(n,i,s,e)}}function dC(t,n,e){t.setAttribute(n,"style",e)}function cC(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function Wh(t,n,e){let{mergedAttrs:r,classes:i,styles:o}=e;r!==null&&LD(t,n,r),i!==null&&cC(t,n,i),o!==null&&dC(t,n,o)}function uC(t,n,e){let r=t.length;for(;;){let i=t.indexOf(n,e);if(i===-1)return i;if(i===0||t.charCodeAt(i-1)<=32){let o=n.length;if(i+o===r||t.charCodeAt(i+o)<=32)return i}e=i+1}}var qh="ng-template";function fC(t,n,e,r){let i=0;if(r){for(;i<n.length&&typeof n[i]=="string";i+=2)if(n[i]==="class"&&uC(n[i+1].toLowerCase(),e,0)!==-1)return!0}else if(au(t))return!1;if(i=n.indexOf(1,i),i>-1){let o;for(;++i<n.length&&typeof(o=n[i])=="string";)if(o.toLowerCase()===e)return!0}return!1}function au(t){return t.type===4&&t.value!==qh}function pC(t,n,e){let r=t.type===4&&!e?qh:t.value;return n===r}function mC(t,n,e){let r=4,i=t.attrs,o=i!==null?yC(i):0,a=!1;for(let s=0;s<n.length;s++){let l=n[s];if(typeof l=="number"){if(!a&&!Ot(r)&&!Ot(l))return!1;if(a&&Ot(l))continue;a=!1,r=l|r&1;continue}if(!a)if(r&4){if(r=2|r&1,l!==""&&!pC(t,l,e)||l===""&&n.length===1){if(Ot(r))return!1;a=!0}}else if(r&8){if(i===null||!fC(t,i,l,e)){if(Ot(r))return!1;a=!0}}else{let d=n[++s],c=hC(l,i,au(t),e);if(c===-1){if(Ot(r))return!1;a=!0;continue}if(d!==""){let u;if(c>o?u="":u=i[c+1].toLowerCase(),r&2&&d!==u){if(Ot(r))return!1;a=!0}}}}return Ot(r)||a}function Ot(t){return(t&1)===0}function hC(t,n,e,r){if(n===null)return-1;let i=0;if(r||!e){let o=!1;for(;i<n.length;){let a=n[i];if(a===t)return i;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=n[++i];for(;typeof s=="string";)s=n[++i];continue}else{if(a===4)break;if(a===0){i+=4;continue}}i+=o?1:2}return-1}else return bC(n,t)}function Yh(t,n,e=!1){for(let r=0;r<n.length;r++)if(mC(t,n[r],e))return!0;return!1}function gC(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function yC(t){for(let n=0;n<t.length;n++){let e=t[n];if(vh(e))return n}return t.length}function bC(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let r=t[e];if(typeof r=="number")return-1;if(r===n)return e;e++}return-1}function _C(t,n){e:for(let e=0;e<n.length;e++){let r=n[e];if(t.length===r.length){for(let i=0;i<t.length;i++)if(t[i]!==r[i])continue e;return!0}}return!1}function qm(t,n){return t?":not("+n.trim()+")":n}function vC(t){let n=t[0],e=1,r=2,i="",o=!1;for(;e<t.length;){let a=t[e];if(typeof a=="string")if(r&2){let s=t[++e];i+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else r&8?i+="."+a:r&4&&(i+=" "+a);else i!==""&&!Ot(a)&&(n+=qm(o,i),i=""),r=a,o=o||!Ot(r);e++}return i!==""&&(n+=qm(o,i)),n}function Zh(t){return t.map(vC).join(",")}function DC(t){let n=[],e=[],r=1,i=2;for(;r<t.length;){let o=t[r];if(typeof o=="string")i===2?o!==""&&n.push(o,t[++r]):i===8&&e.push(o);else{if(!Ot(i))break;i=o}r++}return e.length&&n.push(1,...e),n}var qe={},Wt=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(Wt||{}),CC;function su(t,n){return CC(t,n)}var lu=new Set;var pO=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var Ts=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(Ts||{}),pn=new b(""),Ym=new Set;function br(t){Ym.has(t)||(Ym.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var ks=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=le({token:t,providedIn:"root",factory:()=>new t})}return t})(),du=[0,1,2,3],cu=(()=>{class t{ngZone=f(x);scheduler=f(nn);errorHandler=f(jt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){f(pn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&de(J.AfterRenderHooksStart),this.executing=!0;for(let r of du)for(let i of this.sequences)if(!(i.erroredOrDestroyed||!i.hooks[r]))try{i.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=i.hooks[r];return o(i.pipelinedValue)},i.snapshot))}catch(o){i.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&de(J.AfterRenderHooksEnd)}register(e){let{view:r}=e;r!==void 0?((r[lr]??=[]).push(e),ur(r),r[T]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,r){return r?r.run(Ts.AFTER_NEXT_RENDER,e):e()}static \u0275prov=le({token:t,providedIn:"root",factory:()=>new t})}return t})(),so=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,r,i,o,a=null){this.impl=n,this.hooks=e,this.view=r,this.once=i,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[lr];n&&(this.view[lr]=n.filter(e=>e!==this))}};function Je(t,n){let e=n?.injector??f(j);return br("NgAfterNextRender"),EC(t,e,n,!0)}function wC(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function EC(t,n,e,r){let i=n.get(ks);i.impl??=n.get(cu);let o=n.get(pn,null,{optional:!0}),a=e?.manualCleanup!==!0?n.get(rt):null,s=n.get(Yr,null,{optional:!0}),l=new so(i.impl,wC(t),s?.view,r,a,o?.snapshot(null));return i.impl.register(l),l}var On=null,Kh=null;function Zm(t,n,e,r){On?.maybeQueueEnterAnimation(t,n,e,r)}function Km(t,n,e,r){On===null?r(!1):On.runLeaveAnimationsWithCallback(t,n,e,r)}function SC(t,n,e){On?.cancelLeavingNodes(t,n,e)}function xC(t,n,e){On?.trackLeavingNodes(t,n,e)}function Qm(t){return On!==null&&On.reusedNodes.has(t)}function yc(t){On?.reusedNodes.delete(t)}function IC(t){Kh?.initViewDetachAnimations(t)}function MC(t){Kh?.clearViewDetachAnimations(t)}function Zr(t,n,e,r,i,o,a,s){if(i!=null){let l,d=!1;wt(i)?l=i:on(i)&&(d=!0,i=i[Rt]);let c=We(i);t===0&&r!==null?(Zm(s,r,o,e),a==null?$h(n,r,c):hr(n,r,c,a||null,!0)):t===1&&r!==null?(hr(n,r,c,a||null,!0),SC(o,c,s),Qm(c)||Zm(s,r,o,e)):t===2?(s?.[rm]?.leave?.has(o.index)&&xC(o,c,s),yc(c),Km(s,o,e,u=>{if(Qm(c)){yc(c);return}Gh(n,c,d,u)})):t===3&&(yc(c),Km(s,o,e,()=>{n.destroyNode(c)})),l!=null&&BC(n,t,e,l,o,r,a)}}function NC(t,n){Qh(t,n),n[Rt]=null,n[Be]=null}function AC(t,n,e,r,i,o){r[Rt]=i,r[Be]=n,Os(t,r,e,1,i,o)}function Qh(t,n){n[zt].changeDetectionScheduler?.notify(9),Os(t,n,n[ue],2,null,null)}function TC(t){let n=t[zr];if(!n)return bc(t[M],t);for(;n;){let e=null;if(on(n))e=n[zr];else{let r=n[Ie];r&&(e=r)}if(!e){for(;n&&!n[Ct]&&n!==t;)on(n)&&bc(n[M],n),n=n[Se];n===null&&(n=t),on(n)&&bc(n[M],n),e=n&&n[Ct]}n=e}}function uu(t,n){let e=t[dr],r=e.indexOf(n);e.splice(r,1)}function Rs(t,n){if(cr(n))return;let e=n[ue];e.destroyNode&&Os(t,n,e,3,null,null),TC(n)}function bc(t,n){if(cr(n))return;let e=w(null);try{n[T]&=-129,n[T]|=256,n[ht]&&En(n[ht]),RC(t,n),kC(t,n),n[M].type===1&&n[ue].destroy();let r=n[rn];if(r!==null&&wt(n[Se])){r!==n[Se]&&uu(r,n);let i=n[Ut];i!==null&&i.detachView(t)}Ac(n)}finally{w(e)}}function kC(t,n){let e=t.cleanup,r=n[Hr];if(e!==null)for(let a=0;a<e.length-1;a+=2)if(typeof e[a]=="string"){let s=e[a+3];s>=0?r[s]():r[-s].unsubscribe(),a+=2}else{let s=r[e[a+1]];e[a].call(s)}r!==null&&(n[Hr]=null);let i=n[Jt];if(i!==null){n[Jt]=null;for(let a=0;a<i.length;a++){let s=i[a];s()}}let o=n[en];if(o!==null){n[en]=null;for(let a of o)a.destroy()}}function RC(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let r=0;r<e.length;r+=2){let i=n[e[r]];if(!(i instanceof gr)){let o=e[r+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=i[o[a]],l=o[a+1];de(J.LifecycleHookStart,s,l);try{l.call(s)}finally{de(J.LifecycleHookEnd,s,l)}}else{de(J.LifecycleHookStart,i,o);try{o.call(i)}finally{de(J.LifecycleHookEnd,i,o)}}}}}function Xh(t,n,e){if(n===null)throw new A(510,!1);return OC(t,n.parent,e)}function OC(t,n,e){let r=n;for(;r!==null&&r.type&168;)n=r,r=n.parent;if(r===null)return e[Rt];if(an(r)){let{encapsulation:i}=t.data[r.directiveStart+r.componentOffset];if(i===Pt.None||i===Pt.Emulated)return null}return Et(r,e)}function Jh(t,n,e){return PC(t,n,e)}function FC(t,n,e){return t.type&40?Et(t,e):null}var PC=FC,Xm;function fu(t,n,e,r){let i=Xh(t,r,n),o=n[ue],a=r.parent||n[Be],s=Jh(a,r,n);if(i!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)Wm(o,i,e[l],s,!1);else Wm(o,i,e,s,!1);Xm!==void 0&&Xm(o,r,n,e,i)}function ro(t,n){if(n!==null){let e=n.type;if(e&3)return Et(n,t);if(e&4)return Fc(-1,t[n.index]);if(e&8){let r=n.child;if(r!==null)return ro(t,r);{let i=t[n.index];return wt(i)?Fc(-1,i):We(i)}}else{if(e&128)return ro(t,n.next);if(e&32)return su(n,t)()||We(t[n.index]);{let r=eg(t,n);if(r!==null){if(Array.isArray(r))return r[0];let i=tn(t[Ge]);return ro(i,r)}else return ro(t,n.next)}}}return null}function eg(t,n){if(n!==null){let r=t[Ge][Be],i=n.projection;return r.projection[i]}return null}function Fc(t,n){let e=Ie+t+1;if(e<n.length){let r=n[e],i=r[M].firstChild;if(i!==null)return ro(r,i)}return n[An]}function pu(t,n,e,r,i,o,a){for(;e!=null;){let s=r[Ht];if(e.type===128){e=e.next;continue}let l=r[e.index],d=e.type;if(a&&n===0&&(l&&Xr(We(l),r),e.flags|=2),!As(e))if(d&8)pu(t,n,e.child,r,i,o,!1),Zr(n,t,s,i,l,e,o,r);else if(d&32){let c=su(e,r),u;for(;u=c();)Zr(n,t,s,i,u,e,o,r);Zr(n,t,s,i,l,e,o,r)}else d&16?tg(t,n,r,e,i,o):Zr(n,t,s,i,l,e,o,r);e=a?e.projectionNext:e.next}}function Os(t,n,e,r,i,o){t.type===3?LC(e,r,n,i,o):pu(e,r,t.firstChild,n,i,o,!1)}function LC(t,n,e,r,i){let a=e[M].firstChild,s=a.next,l=We(e[a.index]),d=We(e[s.index]),c=s.index+1,u=e[c];if(n===1||n===0)r!==null&&(u&&u.hasChildNodes()?hr(t,r,u,i,!0):(hr(t,r,l,i,!0),hr(t,r,d,i,!0)));else if(n===2){if(u||(u=document.createDocumentFragment(),e[c]=u),l&&l.parentNode===u)return;let m=l;for(;m!==null;){let p=m.nextSibling;if(u.appendChild(m),m===d)break;m=p}}}function VC(t,n,e){let r=n[ue],i=Xh(t,e,n),o=e.parent||n[Be],a=Jh(o,e,n);tg(r,0,n,e,i,a)}function tg(t,n,e,r,i,o){let a=e[Ge],l=a[Be].projection[r.projection];if(Array.isArray(l))for(let d=0;d<l.length;d++){let c=l[d];Zr(n,t,e[Ht],i,c,r,o,e)}else{let d=l,c=a[Se];Th(r)&&(d.flags|=128),pu(t,n,d,c,i,o,!0)}}function BC(t,n,e,r,i,o,a){let s=r[An],l=We(r);if(s!==l&&Zr(n,t,e,o,s,i,a),(r[T]&4)===0)for(let d=Ie;d<r.length;d++){let c=r[d];Os(c[M],c,t,n,o,s)}}function jC(t,n,e,r,i){if(n)i?t.addClass(e,r):t.removeClass(e,r);else{let o=r.indexOf("-")===-1?void 0:Wt.DashCase;i==null?t.removeStyle(e,r,o):(typeof i=="string"&&i.endsWith("!important")&&(i=i.slice(0,-10),o|=Wt.Important),t.setStyle(e,r,i,o))}}function mu(t,n,e,r,i,o,a,s,l,d,c){let u=Ae+r,m=u+i,p=HC(u,m),h=typeof d=="function"?d():d;return p[M]={type:t,blueprint:p,template:e,queries:null,viewQuery:s,declTNode:n,data:p.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:m,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:h,incompleteFirstPass:!1,ssrId:c}}function HC(t,n){let e=[];for(let r=0;r<n;r++)e.push(r<t?null:qe);return e}function zC(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=mu(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function hu(t,n,e,r,i,o,a,s,l,d,c){let u=n.blueprint.slice();return u[Rt]=i,u[T]=r|4|128|8|64|1024,(d!==null||t&&t[T]&2048)&&(u[T]|=2048),Zd(u),u[Se]=u[ar]=t,u[xe]=e,u[zt]=a||t&&t[zt],u[ue]=s||t&&t[ue],u[Ht]=l||t&&t[Ht]||null,u[Be]=o,u[qi]=JD(),u[Nn]=c,u[$d]=d,u[Ge]=n.type==2?t[Ge]:u,u}function UC(t,n,e){let r=Et(n,t),i=zC(e),o=t[zt].rendererFactory,a=gu(t,hu(t,i,null,ng(e),r,n,null,o.createRenderer(r,e),null,null,null));return t[n.index]=a}function ng(t){let n=16;return t.onPush&&(n=64),n}function rg(t,n,e,r){if(e===0)return-1;let i=n.length;for(let o=0;o<e;o++)n.push(r),t.blueprint.push(r),t.data.push(null);return i}function gu(t,n){return t[zr]?t[Ud][Ct]=n:t[zr]=n,t[Ud]=n,n}function y(t=1){ig(De(),R(),It()+t,!1)}function ig(t,n,e,r){if(!r)if((n[T]&3)===3){let o=t.preOrderCheckHooks;o!==null&&us(n,o,e)}else{let o=t.preOrderHooks;o!==null&&fs(n,o,0,e)}kn(e)}var Fs=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(Fs||{});function Pc(t,n,e,r){let i=w(null);try{let[o,a,s]=t.inputs[e],l=null;(a&Fs.SignalBased)!==0&&(l=n[o][Ve]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):s!==null&&(r=s.call(n,r)),t.setInput!==null?t.setInput(n,l,r,e,o):hh(n,l,o,r)}finally{w(i)}}function og(t,n,e,r,i){let o=It(),a=r&2;try{kn(-1),a&&n.length>Ae&&ig(t,n,Ae,!1);let s=a?J.TemplateUpdateStart:J.TemplateCreateStart;de(s,i,e),e(r,i)}finally{kn(o);let s=a?J.TemplateUpdateEnd:J.TemplateCreateEnd;de(s,i,e)}}function ag(t,n,e){cg(t,n,e),(e.flags&64)===64&&ug(t,n,e)}function Ps(t,n,e=Et){let r=n.localNames;if(r!==null){let i=n.index+1;for(let o=0;o<r.length;o+=2){let a=r[o+1],s=a===-1?e(n,t):t[a];t[i++]=s}}}function $C(t,n,e,r){let o=r.get(jh,Bh)||e===Pt.ShadowDom||e===Pt.ExperimentalIsolatedShadowDom,a=t.selectRootElement(n,o);return GC(a),a}function GC(t){WC(t)}var WC=()=>null;function qC(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function sg(t,n,e,r,i,o){let a=n[M];if(yu(t,a,n,e,r)){an(t)&&YC(n,t.index);return}t.type&3&&(e=qC(e)),lg(t,n,e,r,i,o)}function lg(t,n,e,r,i,o){if(t.type&3){let a=Et(t,n);r=o!=null?o(r,t.value||"",e):r,r=dg(e,a,r),i.setProperty(a,e,r)}else t.type&12}function dg(t,n,e,r=!1){return t==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?e==null?r?e:"":ao(e):e}function YC(t,n){let e=St(n,t);e[T]&16||(e[T]|=64)}function cg(t,n,e){let r=e.directiveStart,i=e.directiveEnd;an(e)&&UC(n,e,t.data[r+e.componentOffset]),t.firstCreatePass||_s(e,n);let o=e.initialInputs;for(let a=r;a<i;a++){let s=t.data[a],l=oo(n,t,a,e);if(Xr(l,n),o!==null&&QC(n,a-r,l,s,e,o),sn(s)){let d=St(e.index,n);d[xe]=oo(n,t,a,e)}}}function ug(t,n,e){let r=e.directiveStart,i=e.directiveEnd,o=e.index,a=bm();try{kn(o);for(let s=r;s<i;s++){let l=t.data[s],d=n[s];ts(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&ZC(l,d)}}finally{kn(-1),ts(a)}}function ZC(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function fg(t,n){let e=t.directiveRegistry,r=null;if(e)for(let i=0;i<e.length;i++){let o=e[i];Yh(n,o.selectors,!1)&&(r??=[],sn(o)?r.unshift(o):r.push(o))}return r}function KC(t,n,e,r,i,o){let a=Et(t,n);r=dg(e,a,r,!0),lC(n[ue],a,o,t.value,e,r,i)}function QC(t,n,e,r,i,o){let a=o[n];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],d=a[s+1];Pc(r,e,l,d)}}function pg(t,n,e,r,i){let o=Ae+e,a=n[M],s=i(a,n,t,r,e);n[o]=s,Gr(t,!0);let l=t.type===2;return l?(Wh(n[ue],s,t),(um()===0||Zi(t))&&Xr(s,n),fm()):Xr(s,n),os()&&(!l||!As(t))&&fu(a,n,s,t),t}function mg(t){let n=t;return oc()?ac():(n=n.parent,Gr(n,!1)),n}function XC(t,n){let e=t[Ht];if(!e)return;let r;try{r=e.get(Rn,null)}catch{r=null}r?.(n)}function yu(t,n,e,r,i){let o=t.inputs?.[r],a=t.hostDirectiveInputs?.[r],s=!1;if(a)for(let l=0;l<a.length;l+=2){let d=a[l],c=a[l+1],u=n.data[d];Pc(u,e[d],c,i),s=!0}if(o)for(let l of o){let d=e[l],c=n.data[l];Pc(c,d,r,i),s=!0}return s}function JC(t,n){let e=St(n,t),r=e[M];ew(r,e);let i=e[Rt];i!==null&&e[Nn]===null&&(e[Nn]=kc(i,e[Ht])),de(J.ComponentStart);try{bu(r,e,e[xe])}finally{de(J.ComponentEnd,e[xe])}}function ew(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function bu(t,n,e){rs(n);try{let r=t.viewQuery;r!==null&&Rc(1,r,e);let i=t.template;i!==null&&og(t,n,i,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[Ut]?.finishViewCreation(t),t.staticContentQueries&&Hh(t,n),t.staticViewQueries&&Rc(2,t.viewQuery,e);let o=t.components;o!==null&&tw(n,o)}catch(r){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),r}finally{n[T]&=-5,is()}}function tw(t,n){for(let e=0;e<n.length;e++)JC(t,n[e])}function ho(t,n,e,r){let i=w(null);try{let o=n.tView,a=hu(t,o,e,16,null,n,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),s=t[n.index];a[rn]=s;let l=t[Ut];return l!==null&&(a[Ut]=l.createEmbeddedView(o)),bu(o,a,e),a}finally{w(i)}}function Jr(t,n){return!n||n.firstChild===null||Th(t)}function lo(t,n,e,r,i=!1){if(t.type===3){let o=t.firstChild,a=o.next,s=We(n[o.index]),l=We(n[a.index]),d=s;for(;d!==null&&(r.push(d),d!==l);)d=d.nextSibling;return r}for(;e!==null;){if(e.type===128){e=i?e.projectionNext:e.next;continue}let o=n[e.index];if(o!==null)if(wt(o)){let s=o[An];s!==o[Rt]&&r.push(We(o)),o[T]&4||hg(o,r),r.push(s)}else r.push(We(o));let a=e.type;if(a&8)lo(t,n,e.child,r);else if(a&32){let s=su(e,n),l;for(;l=s();)r.push(l)}else if(a&16){let s=eg(n,e);if(Array.isArray(s))r.push(...s);else{let l=tn(n[Ge]);lo(l[M],l,s,r,!0)}}e=i?e.projectionNext:e.next}return r}function hg(t,n){for(let e=Ie;e<t.length;e++){let r=t[e],i=r[M].firstChild;i!==null&&lo(r[M],r,i,n)}}function gg(t){if(t[lr]!==null){for(let n of t[lr])n.impl.addSequence(n);t[lr].length=0}}var yg=[];function nw(t){return t[ht]??rw(t)}function rw(t){let n=yg.pop()??Object.create(ow);return n.lView=t,n}function iw(t){t.lView[ht]!==t&&(t.lView=null,yg.push(t))}var ow=W(C({},$n),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{ur(t.lView)},consumerOnSignalRead(){this.lView[ht]=this}});function aw(t){let n=t[ht]??Object.create(sw);return n.lView=t,n}var sw=W(C({},$n),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=tn(t.lView);for(;n&&!bg(n[M]);)n=tn(n);n&&Kd(n)},consumerOnSignalRead(){this.lView[ht]=this}});function bg(t){return t.type!==2}function _g(t){if(t[en]===null)return;let n=!0;for(;n;){let e=!1;for(let r of t[en])if(r.dirty&&(e=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),t[en]===null))return;n=e&&!!(t[T]&4096)}}var lw=100;function vg(t,n=0){let r=t[zt].rendererFactory,i=!1;i||r.begin?.();try{dw(t,n)}finally{i||r.end?.()}}function dw(t,n){let e=sc();try{ji(!0),Lc(t,n);let r=0;for(;Qi(t);){if(r===lw)throw new A(103,!1);r++,Lc(t,1)}}finally{ji(e)}}function cw(t,n,e,r){if(cr(n))return;let i=n[T],o=!1,a=!1;rs(n);let s=!0,l=null,d=null;o||(bg(t)?(d=nw(n),l=wn(d)):ra()===null?(s=!1,d=aw(n),l=wn(d)):n[ht]&&(En(n[ht]),n[ht]=null));try{Zd(n),hm(t.bindingStartIndex),e!==null&&og(t,n,e,2,r);let c=(i&3)===3;if(!o)if(c){let p=t.preOrderCheckHooks;p!==null&&us(n,p,null)}else{let p=t.preOrderHooks;p!==null&&fs(n,p,0,null),hc(n,0)}if(a||uw(n),_g(n),Cg(n,0),t.contentQueries!==null&&Hh(t,n),!o)if(c){let p=t.contentCheckHooks;p!==null&&us(n,p)}else{let p=t.contentHooks;p!==null&&fs(n,p,1),hc(n,1)}pw(t,n);let u=t.components;u!==null&&Eg(n,u,0);let m=t.viewQuery;if(m!==null&&Rc(2,m,r),!o)if(c){let p=t.viewCheckHooks;p!==null&&us(n,p)}else{let p=t.viewHooks;p!==null&&fs(n,p,2),hc(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[Za]){for(let p of n[Za])p();n[Za]=null}o||(gg(n),n[T]&=-73)}catch(c){Dg(n,c,!o)}finally{d!==null&&(Gn(d,l),s&&iw(d)),is()}}function Dg(t,n,e=!1){let r=!1,i=n,o=t,a=w(null);try{for(;o!==null;){if(wt(o)){o=o[Se];continue}let s=o[Ur];if(s)try{let l=t[Ge][xe],d=l?.constructor,c={declarationInstance:l,declarationType:d,caughtBy:s},u=w(null);try{s(Tm(i),c)}finally{w(u)}r=!0;break}catch(l){i=l}o=o[Se]}}finally{w(a)}if(!r)throw e&&ur(t),i}function Cg(t,n){for(let e=Rh(t);e!==null;e=Oh(e))for(let r=Ie;r<e.length;r++){let i=e[r];wg(i,n)}}function uw(t){for(let n=Rh(t);n!==null;n=Oh(n)){if(!(n[T]&2))continue;let e=n[dr];for(let r=0;r<e.length;r++){let i=e[r];Kd(i)}}}function fw(t,n,e){de(J.ComponentStart);let r=St(n,t);try{wg(r,e)}finally{de(J.ComponentEnd,r[xe])}}function wg(t,n){Qa(t)&&Lc(t,n)}function Lc(t,n){let r=t[M],i=t[T],o=t[ht],a=!!(n===0&&i&16);if(a||=!!(i&64&&n===0),a||=!!(i&1024),a||=!!(o?.dirty&&xr(o)),a||=!1,o&&(o.dirty=!1),t[T]&=-5121,a)cw(r,t,r.template,t[xe]);else if(i&4096){let s=w(null);try{try{_g(t)}catch(d){Dg(t,d,!0)}Cg(t,1);let l=r.components;l!==null&&Eg(t,l,1),gg(t)}finally{w(s)}}}function Eg(t,n,e){for(let r=0;r<n.length;r++)fw(t,n[r],e)}function pw(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let r=0;r<e.length;r++){let i=e[r];if(i<0)kn(~i);else{let o=i,a=e[++r],s=e[++r];ym(a,o);let l=n[o];de(J.HostBindingsUpdateStart,l);try{s(2,l)}finally{de(J.HostBindingsUpdateEnd,l)}}}}finally{kn(-1)}}function _u(t,n){let e=sc()?64:1088;for(t[zt].changeDetectionScheduler?.notify(n);t;){t[T]|=e;let r=tn(t);if($r(t)&&!r)return t;t=r}return null}function Sg(t,n,e,r){return[t,!0,0,n,null,r,null,e,null,null]}function xg(t,n){let e=Ie+n;if(e<t.length)return t[e]}function go(t,n,e,r=!0){let i=n[M];if(mw(i,n,t,e),r){let a=Fc(e,t),s=n[ue],l=s.parentNode(t[An]);l!==null&&AC(i,t[Be],s,n,l,a)}let o=n[Nn];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function Ig(t,n){let e=co(t,n);return e!==void 0&&Rs(e[M],e),e}function co(t,n){if(t.length<=Ie)return;let e=Ie+n,r=t[e];if(r){let i=r[rn];i!==null&&i!==t&&uu(i,r),n>0&&(t[e-1][Ct]=r[Ct]);let o=Gi(t,Ie+n);NC(r[M],r);let a=o[Ut];a!==null&&a.detachView(o[M]),r[Se]=null,r[Ct]=null,r[T]&=-129}return r}function mw(t,n,e,r){let i=Ie+r,o=e.length;r>0&&(e[i-1][Ct]=n),r<o-Ie?(n[Ct]=e[i],Ld(e,Ie+r,n)):(e.push(n),n[Ct]=null),n[Se]=e;let a=n[rn];a!==null&&e!==a&&Mg(a,n);let s=n[Ut];s!==null&&s.insertView(t),Xa(n),n[T]|=128}function Mg(t,n){let e=t[dr],r=n[Se];if(on(r))t[T]|=2;else{let i=r[Se][Ge];n[Ge]!==i&&(t[T]|=2)}e===null?t[dr]=[n]:e.push(n)}var Fn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[M];return lo(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[xe]}set context(n){this._lView[xe]=n}get destroyed(){return cr(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[Se];if(wt(n)){let e=n[Yi],r=e?e.indexOf(this):-1;r>-1&&(co(n,r),Gi(e,r))}this._attachedToViewContainer=!1}Rs(this._lView[M],this._lView)}onDestroy(n){Ja(this._lView,n)}markForCheck(){_u(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[T]&=-129}reattach(){Xa(this._lView),this._lView[T]|=128}detectChanges(){this._lView[T]|=1024,vg(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new A(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=$r(this._lView),e=this._lView[rn];e!==null&&!n&&uu(e,this._lView),Qh(this._lView[M],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new A(902,!1);this._appRef=n;let e=$r(this._lView),r=this._lView[rn];r!==null&&!e&&Mg(r,this._lView),Xa(this._lView)}};var un=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=hw;constructor(e,r,i){this._declarationLView=e,this._declarationTContainer=r,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,r){return this.createEmbeddedViewImpl(e,r)}createEmbeddedViewImpl(e,r,i){let o=ho(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:r,dehydratedView:i});return new Fn(o)}}return t})();function hw(){return Ls(je(),R())}function Ls(t,n){return t.type&4?new un(n,t,ni(t,n)):null}function ri(t,n,e,r,i){let o=t.data[n];if(o===null)o=gw(t,n,e,r,i),gm()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=r,o.attrs=i;let a=pm();o.injectorIndex=a===null?-1:a.injectorIndex}return Gr(o,!0),o}function gw(t,n,e,r,i){let o=ic(),a=oc(),s=a?o:o&&o.parent,l=t.data[n]=bw(t,s,e,n,r,i);return yw(t,l,o,a),l}function yw(t,n,e,r){t.firstChild===null&&(t.firstChild=n),e!==null&&(r?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function bw(t,n,e,r,i,o){let a=n?n.injectorIndex:-1,s=0;return tc()&&(s|=128),{type:e,index:r,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:i,namespace:cc(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function _w(t){let n=t[Gd]??[],r=t[Se][ue],i=[];for(let o of n)o.data[Vh]!==void 0?i.push(o):vw(o,r);t[Gd]=i}function vw(t,n){let e=0,r=t.firstChild;if(r){let i=t.data[Lh];for(;e<i;){let o=KD(r);Gh(n,r,!1),r=o,e++}}}var Dw=()=>null,Cw=()=>null;function Ds(t,n){return Dw(t,n)}function Ng(t,n,e){return Cw(t,n,e)}var Ag=class{},Oe=class{},ye=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>ww()};function ww(){let t=R(),n=je(),e=St(n.index,t);return(on(e)?e:t)[ue]}var Tg=(()=>{class t{static \u0275prov=le({token:t,providedIn:"root",factory:()=>null})}return t})();function kg(t){return t.debugInfo?.className||t.type.name||null}var ms={},Cs=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,r){let i=this.injector.get(n,ms,r);return i!==ms||e===ms?i:this.parentInjector.get(n,e,r)}};function Mt(t,n,e){if(e===qe)return!1;let r=t[n];return Object.is(r,e)?!1:(t[n]=e,!0)}function ws(t,n,e,r){let i=Mt(t,n,e);return Mt(t,n+1,r)||i}function Ew(t,n,e,r,i){let o=ws(t,n,e,r);return Mt(t,n+2,i)||o}function Sw(t,n,e,r,i,o){let a=ws(t,n,e,r);return ws(t,n+2,i,o)||a}function hs(t,n,e){return function r(i){let o=r.__ngNativeEl__;o!==void 0&&tC(i,o);let a=an(t)?St(t.index,n):n;_u(a,5);let s=n[xe],l=Jm(n,s,e,i),d=r.__ngNextListenerFn__;for(;d;)l=Jm(n,s,d,i)&&l,d=d.__ngNextListenerFn__;return l}}function Jm(t,n,e,r){let i=w(null);try{return de(J.OutputStart,n,e),e(r)!==!1}catch(o){return XC(t,o),!1}finally{de(J.OutputEnd,n,e),w(i)}}function Rg(t,n,e,r,i,o,a,s){let l=Zi(t),d=!1,c=null;if(!r&&l&&(c=Iw(n,e,o,t.index)),c!==null){let u=c.__ngLastListenerFn__||c;u.__ngNextListenerFn__=a,c.__ngLastListenerFn__=a,d=!0}else{let u=Et(t,e),m=r?r(u):u;rC(e,m,o,s),r||(s.__ngNativeEl__=u);let p=i.listen(m,o,s);if(!xw(o)){let h=r?_=>r(We(_[t.index])):t.index;Og(h,n,e,o,s,p,!1)}}return d}function xw(t){return t.startsWith("animation")||t.startsWith("transition")}function Iw(t,n,e,r){let i=t.cleanup;if(i!=null)for(let o=0;o<i.length-1;o+=2){let a=i[o];if(a===e&&i[o+1]===r){let s=n[Hr],l=i[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function Og(t,n,e,r,i,o,a){let s=n.firstCreatePass?Xd(n):null,l=Qd(e),d=l.length;l.push(i,o),s&&s.push(r,t,d,(d+1)*(a?-1:1))}function eh(t,n,e,r,i,o){let a=n[e],s=n[M],d=s.data[e].outputs[r],u=a[d].subscribe(o);Og(t.index,s,n,i,o,u,!0)}var Vc=Symbol("BINDING");var _r=new b("");function Es(t,n,e){let r=e?t.styles:null,i=e?t.classes:null,o=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")o=s;else if(o==1)i=ja(i,s);else if(o==2){let l=s,d=n[++a];r=ja(r,l+": "+d+";")}}e?t.styles=r:t.stylesWithoutHost=r,e?t.classes=i:t.classesWithoutHost=i}function He(t,n=0){let e=R();if(e===null)return U(t,n);let r=je();return Ih(r,e,Ue(t),n)}function vu(){let t="invalid";throw new Error(t)}function Fg(t,n,e,r,i){let o=r===null?null:{"":-1},a=i(t,e);if(a!==null){let s=a,l=null,d=null;for(let c of a)if(c.resolveHostDirectives!==null){[s,l,d]=c.resolveHostDirectives(a);break}Aw(t,n,e,s,o,l,d)}o!==null&&r!==null&&Mw(e,r,o)}function Mw(t,n,e){let r=t.localNames=[];for(let i=0;i<n.length;i+=2){let o=e[n[i+1]];if(o==null)throw new A(-301,!1);r.push(n[i],o)}}function Nw(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function Aw(t,n,e,r,i,o,a){let s=r.length,l=null;for(let m=0;m<s;m++){let p=r[m];l===null&&sn(p)&&(l=p,Nw(t,e,m)),Mc(_s(e,n),t,p.type)}Pw(e,t.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let m=0;m<s;m++){let p=r[m];p.providersResolver&&p.providersResolver(p)}let d=!1,c=!1,u=rg(t,n,s,null);s>0&&(e.directiveToIndex=new Map);for(let m=0;m<s;m++){let p=r[m];if(e.mergedAttrs=Qr(e.mergedAttrs,p.hostAttrs),kw(t,e,n,u,p),Fw(u,p,i),a!==null&&a.has(p)){let[_,I]=a.get(p);e.directiveToIndex.set(p.type,[u,_+e.directiveStart,I+e.directiveStart])}else(o===null||!o.has(p))&&e.directiveToIndex.set(p.type,u);p.contentQueries!==null&&(e.flags|=4),(p.hostBindings!==null||p.hostAttrs!==null||p.hostVars!==0)&&(e.flags|=64);let h=p.type.prototype;!d&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),d=!0),!c&&(h.ngOnChanges||h.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),c=!0),u++}Tw(t,e,o)}function Tw(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++){let i=t.data[r];if(e===null||!e.has(i))th(0,n,i,r),th(1,n,i,r),rh(n,r,!1);else{let o=e.get(i);nh(0,n,o,r),nh(1,n,o,r),rh(n,r,!0)}}}function th(t,n,e,r){let i=t===0?e.inputs:e.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a;t===0?(a=n.inputs??={},Pg(n,o)):a=n.outputs??={},a[o]??=[],a[o].push(r)}}function nh(t,n,e,r){let i=t===0?e.inputs:e.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a=i[o],s;t===0?(s=n.hostDirectiveInputs??={},Pg(n,a)):s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(r,o)}}function Pg(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function rh(t,n,e){let{attrs:r,inputs:i,hostDirectiveInputs:o}=t;if(r===null||!e&&i===null||e&&o===null||au(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let a=null,s=0;for(;s<r.length;){let l=r[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(i,l)){let d=i[l];for(let c of d)if(c===n){a??=[],a.push(l,r[s+1]);break}}else if(e&&Object.hasOwn(o,l)){let d=o[l];for(let c=0;c<d.length;c+=2)if(d[c]===n){a??=[],a.push(d[c+1],r[s+1]);break}}s+=2}t.initialInputs??=[],t.initialInputs.push(a)}function kw(t,n,e,r,i){t.data[r]=i;let o=i.factory||(i.factory=nr(i.type,!0)),a=new gr(o,sn(i),He,null);t.blueprint[r]=a,e[r]=a,Rw(t,n,r,rg(t,e,i.hostVars,qe),i)}function Rw(t,n,e,r,i){let o=i.hostBindings;if(o){let a=t.hostBindingOpCodes;a===null&&(a=t.hostBindingOpCodes=[]);let s=~n.index;Ow(a)!=s&&a.push(s),a.push(e,r,o)}}function Ow(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function Fw(t,n,e){if(e){if(n.exportAs)for(let r=0;r<n.exportAs.length;r++)e[n.exportAs[r]]=t;sn(n)&&(e[""]=t)}}function Pw(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function Lg(t,n,e,r,i,o,a,s){let l=n[M],d=l.consts,c=xt(d,a),u=ri(l,t,e,r,c);return o&&Fg(l,n,u,xt(d,s),i),u.mergedAttrs=Qr(u.mergedAttrs,u.attrs),u.attrs!==null&&Es(u,u.attrs,!1),u.mergedAttrs!==null&&Es(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function Vg(t,n){bh(t,n),Wd(n)&&t.queries.elementEnd(n)}function Lw(t,n,e,r,i,o){let a=n.consts,s=xt(a,i),l=ri(n,t,e,r,s);if(l.mergedAttrs=Qr(l.mergedAttrs,l.attrs),o!=null){let d=xt(a,o);l.localNames=[];for(let c=0;c<d.length;c+=2)l.localNames.push(d[c],-1)}return l.attrs!==null&&Es(l,l.attrs,!1),l.mergedAttrs!==null&&Es(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}var Du="en-US";function Vw(){return typeof $localize<"u"&&$localize.locale||Du}var ii=new b("",{factory:()=>f(ii,{optional:!0,skipSelf:!0})||Vw()});var Bg=typeof ShadowRoot<"u",Bw=typeof Document<"u";function jw(t){return Object.keys(t).map(n=>{let[e,r,i]=t[n],o={propName:e,templateName:n,isSignal:(r&Fs.SignalBased)!==0};return i&&(o.transform=i),o})}function Hw(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function zw(t,n,e){let r=n instanceof $e?n:n?.injector;return r&&t.getStandaloneInjector!==null&&(r=t.getStandaloneInjector(r)||r),r?new Cs(e,r):e}function Uw(t){let n=t.get(Oe,null);if(n===null)throw new A(407,!1);let e=t.get(Tg,null),r=t.get(nn,null),i=t.get(pn,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:r,ngReflect:!1,tracingService:i,locale:t.get(ii,Du)}}function $w(t,n,e){let r=jg(t);return Uh(n,r,r==="svg"?Ki:r==="math"?qd:e)}function Gw(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new A(905,!1)}function jg(t){return(t.selectors[0][0]||"div").toLowerCase()}var ei=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=jw(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=Hw(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=Zh(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,r,i,o,a,s,l){de(J.DynamicComponentStart);let d=w(null);try{let c=this.componentDef,u=zw(c,i||this.ngModule,n),m=Uw(u),p=m.tracingService;return p&&p.componentCreate?p.componentCreate(kg(c),()=>this.createComponentRef(m,u,e,r,o,a,s,l),c.type):this.createComponentRef(m,u,e,r,o,a,s,l)}finally{w(d)}}createComponentRef(n,e,r,i,o,a,s,l){let d=this.componentDef,c=Ww(i,d,a,o,l),u=n.rendererFactory.createRenderer(null,d),m=i?$C(u,i,d.encapsulation,e):$w(d,u,s??null);Gw(m);let p=e.get(_r,null),h=qw(m,()=>e.get(P,null)??Ph());p&&p.addHost(h);let _=a?.some(ih)||o?.some(Z=>typeof Z!="function"&&Z.bindings.some(ih)),I=hu(null,c,null,512|ng(d),null,null,n,u,e,null,kc(m,e,!0));p&&Bg&&h instanceof ShadowRoot&&Ja(I,()=>{p.removeHost(h)}),I[Ae]=m,rs(I);let V=null;try{let Z=Lg(Ae,I,2,"#host",()=>c.directiveRegistry,!0,0);Wh(u,m,Z),Xr(m,I),cg(c,I,Z),V=St(Z.index,I),i&&(V[Nn]=kc(m,V[Ht])),(Z.flags&64)===64&&ug(c,I,Z),zh(c,Z,I),Vg(c,Z),r!==void 0&&Zw(Z,this.ngContentSelectors,r),I[xe]=V[xe],bu(c,I,null)}catch(Z){throw V!==null&&Ac(V),Ac(I),Z}finally{de(J.DynamicComponentEnd),is()}return new Ss(this.componentType,I,!!_)}};function Ww(t,n,e,r,i){let o=t?["ng-version","22.3.4"]:DC(n.selectors[0]),a=null,s=null,l=0;if(e)for(let u of e)l+=u[Vc].requiredVars,u.create&&(u.targetIdx=0,(a??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let m=r[u];if(typeof m!="function")for(let p of m.bindings){l+=p[Vc].requiredVars;let h=u+1;p.create&&(p.targetIdx=h,(a??=[]).push(p)),p.update&&(p.targetIdx=h,(s??=[]).push(p))}}let d=[n];if(r)for(let u of r){let m=typeof u=="function"?u:u.type,p=Ua(m);d.push(p)}return mu(0,null,Yw(a,s),1,l,d,null,null,null,[o],null)}function qw(t,n){let e=t.getRootNode?.();return Bw&&e instanceof Document?e.head:e&&Bg&&e instanceof ShadowRoot?e:n().head}function Yw(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let r of t)r.create();if(e&2&&n)for(let r of n)r.update()}}function ih(t){let n=t[Vc].kind;return n==="input"||n==="twoWay"}var Ss=class extends Ag{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,r){super(),this._rootLView=e,this._hasInputBindings=r,this._tNode=Ka(e[M],Ae),this.location=ni(this._tNode,e),this.instance=St(this._tNode.index,e)[xe],this.hostView=this.changeDetectorRef=new Fn(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let i=this._rootLView,o=yu(r,i[M],i,n,e);this.previousInputValues.set(n,e);let a=St(r.index,i);_u(a,1)}get injector(){return new cn(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function Zw(t,n,e){let r=t.projection=[];for(let i=0;i<n.length;i++){let o=e[i];r.push(o!=null&&o.length?Array.from(o):null)}}var gt=(()=>{class t{static __NG_ELEMENT_ID__=Kw}return t})();function Kw(){let t=je();return Hg(t,R())}var Bc=class t extends gt{_lContainer;_hostTNode;_hostLView;constructor(n,e,r){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=r}get element(){return ni(this._hostTNode,this._hostLView)}get injector(){return new cn(this._hostTNode,this._hostLView)}get parentInjector(){let n=nu(this._hostTNode,this._hostLView);if(Dh(n)){let e=bs(n,this._hostLView),r=ys(n),i=e[M].data[r+8];return new cn(i,e)}else return new cn(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=oh(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-Ie}createEmbeddedView(n,e,r){let i,o,a;typeof r=="number"?i=r:r!=null&&(i=r.index,o=r.injector,a=r.onError);let s=Ds(this._lContainer,n.ssrId),l=n.createEmbeddedViewImpl(e||{},o,s);return a&&(l._lView[Ur]=a),this.insertImpl(l,i,Jr(this._hostTNode,s)),l}createComponent(n,e,r,i,o,a,s){let l,d,c=e||{};l=c.index,r=c.injector,i=c.projectableNodes,o=c.environmentInjector||c.ngModuleRef,a=c.directives,s=c.bindings,d=c.onError;let u=new ei(In(n)),m=r||this.parentInjector;if(!o&&u.ngModule==null){let Z=this.parentInjector.get($e,null);Z&&(o=Z)}let p=In(u.componentType??{}),h=Ds(this._lContainer,p?.id??null),_=h?.firstChild??null,I=u.create(m,i,_,o,a,s,this._getHostElementNamespace());return d&&(I.hostView._lView[Ur]=d),this.insertImpl(I.hostView,l,Jr(this._hostTNode,h)),I}_getHostElementNamespace(){let n=zg(this._lContainer);if(!n||n.namespaceURI==null)return null;let e=oC[n.namespaceURI]??null;return e===Ki&&n.tagName?.toLowerCase()==="foreignobject"?null:e}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,r){let i=n._lView;if(sm(i)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let l=i[Se],d=new t(l,l[Be],l[Se]);d.detach(d.indexOf(n))}}let o=this._adjustIndex(e),a=this._lContainer;return go(a,i,o,r),n.attachToViewContainerRef(),Ld(_c(a),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=oh(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),r=co(this._lContainer,e);r&&(Gi(_c(this._lContainer),e),Rs(r[M],r))}detach(n){let e=this._adjustIndex(n,-1),r=co(this._lContainer,e);return r&&Gi(_c(this._lContainer),e)!=null?new Fn(r):null}_adjustIndex(n,e=0){return n??this.length+e}};function oh(t){return t[Yi]}function _c(t){return t[Yi]||(t[Yi]=[])}function Hg(t,n){let e,r=n[t.index];return wt(r)?e=r:(e=Sg(r,n,null,t),n[t.index]=e,gu(n,e)),Xw(e,n,t,r),new Bc(e,t,n)}function Qw(t,n){let e=t[ue],r=e.createComment(""),i=Et(n,t),o=e.parentNode(i);return hr(e,o,r,e.nextSibling(i),!1),r}function zg(t){let n=t[Se],e=n[ue].parentNode(t[An]);if(e)return e;let r=t[Be].parent;for(;r!==null&&!(r.type&2);)r=r.parent;if(r!==null)return Et(r,n);let i=n[rn];return i===null?null:zg(i)}var Xw=tE,Jw=()=>!1;function eE(t,n,e){return Jw(t,n,e)}function tE(t,n,e,r){if(t[An])return;let i;e.type&8?i=We(r):i=Qw(n,e),t[An]=i}var jc=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},Hc=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let r=n.contentQueries!==null?n.contentQueries[0]:e.length,i=[];for(let o=0;o<r;o++){let a=e.getByIndex(o),s=this.queries[a.indexInDeclarationView];i.push(s.clone())}return new t(i)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)wu(n,e).matches!==null&&this.queries[e].setDirty()}},xs=class{flags;read;predicate;constructor(n,e,r=null){this.flags=e,this.read=r,typeof n=="string"?this.predicate=aE(n):this.predicate=n}},zc=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let r=0;r<this.length;r++){let i=e!==null?e.length:0,o=this.getByIndex(r).embeddedTView(n,i);o&&(o.indexInDeclarationView=r,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let r=0;r<this.queries.length;r++)this.queries[r].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},Uc=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,r=n.parent;for(;r!==null&&r.type&8&&r.index!==e;)r=r.parent;return e===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let r=this.metadata.predicate;if(Array.isArray(r))for(let i=0;i<r.length;i++){let o=r[i];this.matchTNodeWithReadOption(n,e,nE(e,o)),this.matchTNodeWithReadOption(n,e,ps(e,n,o,!1,!1))}else r===un?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,ps(e,n,r,!1,!1))}matchTNodeWithReadOption(n,e,r){if(r!==null){let i=this.metadata.read;if(i!==null)if(i===k||i===gt||i===j||i===un&&e.type&4)this.addMatch(e.index,-2);else{let o=ps(e,n,i,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,r)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function nE(t,n){let e=t.localNames;if(e!==null){for(let r=0;r<e.length;r+=2)if(e[r]===n)return e[r+1]}return null}function rE(t,n){return t.type&11?ni(t,n):t.type&4?Ls(t,n):null}function iE(t,n,e,r){return e===-1?rE(n,t):e===-2?oE(t,n,r):oo(t,t[M],e,n)}function oE(t,n,e){if(e===k)return ni(n,t);if(e===un)return Ls(n,t);if(e===gt)return Hg(n,t);if(e===j)return new cn(n,t)}function Ug(t,n,e,r){let i=n[Ut].queries[r];if(i.matches===null){let o=t.data,a=e.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let d=a[l];if(d<0)s.push(null);else{let c=o[d];s.push(iE(n,c,a[l+1],e.metadata.read))}}i.matches=s}return i.matches}function $c(t,n,e,r){let i=t.queries.getByIndex(e),o=i.matches;if(o!==null){let a=Ug(t,n,i,e);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)r.push(a[s/2]);else{let d=o[s+1],c=n[-l];for(let u=Ie;u<c.length;u++){let m=c[u];m[rn]===m[Se]&&$c(m[M],m,d,r)}if(c[dr]!==null){let u=c[dr];for(let m=0;m<u.length;m++){let p=u[m];$c(p[M],p,d,r)}}}}}return r}function Cu(t,n){return t[Ut].queries[n].queryList}function $g(t,n,e){let r=new vs((e&4)===4);return cm(t,n,r,r.destroy),(n[Ut]??=new Hc).queries.push(new jc(r))-1}function Gg(t,n,e){let r=De();return r.firstCreatePass&&(qg(r,new xs(t,n,e),-1),(n&2)===2&&(r.staticViewQueries=!0)),$g(r,R(),n)}function Wg(t,n,e,r){let i=De();if(i.firstCreatePass){let o=je();qg(i,new xs(n,e,r),o.index),sE(i,t),(e&2)===2&&(i.staticContentQueries=!0)}return $g(i,R(),e)}function aE(t){return t.split(",").map(n=>n.trim())}function qg(t,n,e){t.queries===null&&(t.queries=new zc),t.queries.track(new Uc(n,e))}function sE(t,n){let e=t.contentQueries||(t.contentQueries=[]),r=e.length?e[e.length-1]:-1;n!==r&&e.push(t.queries.length-1,n)}function wu(t,n){return t.queries.getByIndex(n)}function Yg(t,n){let e=t[M],r=wu(e,n);return r.crossesNgTemplate?$c(e,t,n,[]):Ug(e,t,r,n)}function Zg(t,n,e){let r,i=Oi(()=>{r._dirtyCounter();let o=lE(r,t);if(n&&o===void 0)throw new A(-951,!1);return o});return r=i[Ve],r._dirtyCounter=F(0),r._flatValue=void 0,i}function Eu(t){return Zg(!0,!1,t)}function Su(t){return Zg(!0,!0,t)}function Kg(t,n){let e=t[Ve];e._lView=R(),e._queryIndex=n,e._queryList=Cu(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(r=>r+1))}function lE(t,n){let e=t._lView,r=t._queryIndex;if(e===void 0||r===void 0||e[T]&4)return n?void 0:Xe;let i=Cu(e,r),o=Yg(e,r);return i.reset(o,Ah),n?i.first:i._changesDetected||t._flatValue===void 0?t._flatValue=i.toArray():t._flatValue}function vr(t){return!!t&&typeof t.then=="function"}function xu(t){return!!t&&typeof t.subscribe=="function"}var fn=class{};var uo=class extends fn{injector;instance=null;constructor(n){super();let e=new ir([...n.providers,{provide:fn,useValue:this}],n.parent||jr(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function Qg(t,n,e=null){return new uo({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var dE=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let r=jd(!1,e.type),i=r.length>0?Qg([r],this._injector,""):null;this.cachedInjectors.set(e,i)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=le({token:t,providedIn:"environment",factory:()=>new t(U($e))})}return t})();function G(t){return mo(()=>{let n=Xg(t),e=W(C({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==iu.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?i=>i.get(dE).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,data:t.data||{},encapsulation:t.encapsulation||Pt.Emulated,styles:t.styles||Xe,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&br("NgStandalone"),Jg(e);let r=t.dependencies;return e.directiveDefs=ah(r,cE),e.pipeDefs=ah(r,Up),e.id=pE(e),e})}function cE(t){return In(t)||Ua(t)}function _e(t){return mo(()=>({type:t.type,bootstrap:t.bootstrap||Xe,declarations:t.declarations||Xe,imports:t.imports||Xe,exports:t.exports||Xe,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function uE(t,n){if(t==null)return Mn;let e={};for(let r in t)if(Object.hasOwn(t,r)){let i=t[r],o,a,s,l;Array.isArray(i)?(s=i[0],o=i[1],a=i[2]??o,l=i[3]||null):(o=i,a=i,s=Fs.None,l=null),e[o]=[r,s,l],n[o]=a}return e}function fE(t){if(t==null)return Mn;let n={};for(let e in t)Object.hasOwn(t,e)&&(n[t[e]]=e);return n}function O(t){return mo(()=>{let n=Xg(t);return Jg(n),n})}function Xg(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||Mn,exportAs:t.exportAs||null,standalone:t.standalone??!0,selectors:t.selectors||Xe,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:uE(t.inputs,n),outputs:fE(t.outputs),debugInfo:null}}function Jg(t){t.features?.forEach(n=>n(t))}function ah(t,n){return t?()=>{let e=typeof t=="function"?t():t,r=[];for(let i of e){let o=n(i);o!==null&&r.push(o)}return r}:null}function pE(t){let n=0,e=typeof t.consts=="function"?"":t.consts,r=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of r.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var ey=new b("");var Iu=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,r)=>{this.resolve=e,this.reject=r});appInits=f(ey,{optional:!0})??[];injector=f(j);destroyRef=f(rt);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let i of this.appInits){if(this.destroyRef.destroyed)break;let o=Ya(this.injector,i);if(vr(o))e.push(o);else if(xu(o)){let a=new Promise((s,l)=>{let d=!1,c,u=()=>{d=!0,c?.(),c=void 0},m=o.subscribe({complete:()=>{u(),s()},error:p=>{u(),l(p)}});d||(this.destroyRef.destroyed?(m?.unsubscribe?.(),u(),s()):c=this.destroyRef.onDestroy(()=>{m?.unsubscribe?.(),u(),s()}))});e.push(a)}}let r=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)e.length>0&&Promise.all(e).catch(()=>{}),this.resolve();else if(e.length===0)r();else{let i=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(e).then(()=>{i(),this.destroyRef.destroyed||r()}).catch(o=>{i(),this.destroyRef.destroyed||this.reject(o)})}this.initialized=!0}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function mE(t){return Object.getPrototypeOf(t.prototype).constructor}function Fe(t){let n=mE(t.type),e=!0,r=[t];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let i,o=Object.hasOwn(n,Ui)?n[Ui]:void 0,a=Object.hasOwn(n,$i)?n[$i]:void 0;if(sn(t))i=o??a;else{if(o&&t.selectors&&t.selectors.length>0)throw new A(903,!1);i=o??a}if(i){if(e){r.push(i);let l=t;l.inputs=vc(t.inputs),l.declaredInputs=vc(t.declaredInputs),l.outputs=vc(t.outputs);let d=i.hostBindings;d&&_E(t,d);let c=i.viewQuery,u=i.contentQueries;c&&yE(t,c),u&&bE(t,u),hE(t,i),zp(t.outputs,i.outputs);let m=i.data?.animation;if(m){let p=t.data??={};p.animation=(p.animation||[]).concat(m)}}let s=i.features;if(s)for(let l=0;l<s.length;l++){let d=s[l];d&&d.ngInherit&&d(t),d===Fe&&(e=!1)}}n=Object.getPrototypeOf(n)}gE(r)}function hE(t,n){for(let e in n.inputs){if(!Object.hasOwn(n.inputs,e)||Object.hasOwn(t.inputs,e))continue;let r=n.inputs[e];r!==void 0&&(t.inputs[e]=r,t.declaredInputs[e]=n.declaredInputs[e])}}function gE(t){let n=0,e=null;for(let r=t.length-1;r>=0;r--){let i=t[r];i.hostVars=n+=i.hostVars,i.hostAttrs=Qr(i.hostAttrs,e=Qr(e,i.hostAttrs))}}function vc(t){return t===Mn?{}:t===Xe?[]:t}function yE(t,n){let e=t.viewQuery;e?t.viewQuery=(r,i)=>{n(r,i),e(r,i)}:t.viewQuery=n}function bE(t,n){let e=t.contentQueries;e?t.contentQueries=(r,i,o)=>{n(r,i,o),e(r,i,o)}:t.contentQueries=n}function _E(t,n){let e=t.hostBindings;e?t.hostBindings=(r,i)=>{n(r,i),e(r,i)}:t.hostBindings=n}function ty(t,n,e,r,i,o,a,s){if(e.firstCreatePass){t.mergedAttrs=Qr(t.mergedAttrs,t.attrs);let c=t.tView=mu(2,t,i,o,a,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),c.queries=e.queries.embeddedTView(t))}s&&(t.flags|=s),Gr(t,!1);let l=DE(e,n,t,r);os()&&fu(e,n,l,t),Xr(l,n);let d=Sg(l,n,l,t);n[r+Ae]=d,gu(n,d),eE(d,t,n)}function vE(t,n,e,r,i,o,a,s,l,d,c){let u=e+Ae,m;return n.firstCreatePass?(m=ri(n,u,4,a||null,s||null),ec()&&Fg(n,t,m,xt(n.consts,d),fg),bh(n,m)):m=n.data[u],ty(m,t,n,e,r,i,o,l),Zi(m)&&ag(n,t,m),d!=null&&Ps(t,m,c),m}function fo(t,n,e,r,i,o,a,s,l,d,c){let u=e+Ae,m;if(n.firstCreatePass){if(m=ri(n,u,4,a||null,s||null),d!=null){let p=xt(n.consts,d);m.localNames=[];for(let h=0;h<p.length;h+=2)m.localNames.push(p[h],-1)}}else m=n.data[u];return ty(m,t,n,e,r,i,o,l),d!=null&&Ps(t,m,c),m}function mn(t,n,e,r,i,o,a,s){let l=R(),d=De(),c=xt(d.consts,o);return vE(l,d,t,n,e,r,i,c,void 0,a,s),mn}var DE=CE;function CE(t,n,e,r){return as(!0),n[ue].createComment("")}var Mu=new b("");var ny=new b("");function ry(){Kl(t=>{let n="";throw new A(-600,n)})}var wE=10;var qt=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=f(Rn);afterRenderManager=f(ks);zonelessEnabled=f(no);rootEffectScheduler=f(ls);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new S;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=f(qr);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(ft(e=>!e))}constructor(){f(pn,{optional:!0})}whenStable(){let e;return new Promise(r=>{e=this.isStable.subscribe({next:i=>{i&&r()}})}).finally(()=>{e.unsubscribe()})}_injector=f($e);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,r){return this.bootstrapImpl(e,r)}bootstrapImpl(e,r,i=j.NULL){return this._injector.get(x).run(()=>{if(de(J.BootstrapComponentStart),!this._injector.get(Iu).done){let V="";throw new A(405,V)}let s=In(e),l=this._injector.get(fn),d=new ei(s,l);this.componentTypes.push(e);let{hostElement:c,directives:u,bindings:m}=EE(r),p=c||d.selector,h=d.create(i,[],p,l.injector,u,m),_=h.location.nativeElement,I=h.injector.get(Mu,null);return I?.registerApplication(_),h.onDestroy(()=>{this.detachView(h.hostView),io(this.components,h),I?.unregisterApplication(_)}),this._loadComponent(h),de(J.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){de(J.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Ts.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw de(J.ChangeDetectionEnd),new A(101,!1);let e=w(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,w(e),this.afterTick.next(),de(J.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Oe,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<wE;){de(J.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{de(J.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i}of this.allViews){if(!r&&!Qi(i))continue;let o=r&&!this.zonelessEnabled?0:1;vg(i,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Qi(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let r=e;this._views.push(r),r.attachToAppRef(this)}detachView(e){let r=e;io(this._views,r),r.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(i){this.internalErrorHandler(i)}this.components.push(e),this._injector.get(ny,[]).forEach(i=>i(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(e){return this._destroyListeners.push(e),()=>io(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new A(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function EE(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function io(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function he(t,n,e,r){let i=R(),o=Tn();if(Mt(i,o,n)){let a=De(),s=Ji();KC(s,i,t,n,e,r)}return he}var Gc=class{destroy(n){}updateValue(n,e){}swap(n,e){let r=Math.min(n,e),i=Math.max(n,e),o=this.detach(i);if(i-r>1){let a=this.detach(r);this.attach(r,o),this.attach(i,a)}else this.attach(r,o)}move(n,e){this.attach(e,this.detach(n))}};function Dc(t,n,e,r,i){return t===e&&Object.is(n,r)?1:Object.is(i(t,n),i(e,r))?-1:0}function SE(t,n,e,r){let i,o,a=0,s=t.length-1,l=void 0;if(Array.isArray(n)){w(r);let d=n.length-1;for(w(null);a<=s&&a<=d;){let c=t.at(a),u=n[a],m=Dc(a,c,a,u,e);if(m!==0){m<0&&t.updateValue(a,u),a++;continue}let p=t.at(s),h=n[d],_=Dc(s,p,d,h,e);if(_!==0){_<0&&t.updateValue(s,h),s--,d--;continue}let I=e(a,c),V=e(s,p),Z=e(a,u);if(Object.is(Z,V)){let Dn=e(d,h);Object.is(Dn,I)?(t.swap(a,s),t.updateValue(s,h),d--,s--):t.move(s,a),t.updateValue(a,u),a++;continue}if(i??=new Is,o??=lh(t,a,s,e),Wc(t,i,a,Z))t.updateValue(a,u),a++,s++;else if(o.has(Z))i.set(I,t.detach(a)),s--;else{let Dn=t.create(a,n[a]);t.attach(a,Dn),a++,s++}}for(;a<=d;)sh(t,i,e,a,n[a]),a++}else if(n!=null){w(r);let d=n[Symbol.iterator],c=typeof d=="function"?d.call(n):null;if(w(null),c===null)throw new A(-957,!1);let u=c.next();for(;!u.done&&a<=s;){let m=t.at(a),p=u.value,h=Dc(a,m,a,p,e);if(h!==0)h<0&&t.updateValue(a,p),a++,u=c.next();else{i??=new Is,o??=lh(t,a,s,e);let _=e(a,p);if(Wc(t,i,a,_))t.updateValue(a,p),a++,s++,u=c.next();else if(!o.has(_))t.attach(a,t.create(a,p)),a++,s++,u=c.next();else{let I=e(a,m);i.set(I,t.detach(a)),s--}}}for(;!u.done;)sh(t,i,e,t.length,u.value),u=c.next()}for(;a<=s;)t.destroy(t.detach(s--));i?.forEach(d=>{t.destroy(d)})}function Wc(t,n,e,r){return n!==void 0&&n.has(r)?(t.attach(e,n.get(r)),n.delete(r),!0):!1}function sh(t,n,e,r,i){if(Wc(t,n,r,e(r,i)))t.updateValue(r,i);else{let o=t.create(r,i);t.attach(r,o)}}function lh(t,n,e,r){let i=new Set;for(let o=n;o<=e;o++)i.add(r(o,t.at(o)));return i}var Is=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let r=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let i=this._vMap;for(;i.has(r);)r=i.get(r);i.set(r,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,r]of this.kvMap)if(n(r,e),this._vMap!==void 0){let i=this._vMap;for(;i.has(r);)r=i.get(r),n(r,e)}}};function ae(t,n,e,r,i,o,a,s){br("NgControlFlow");let l=R(),d=De(),c=xt(d.consts,o);return fo(l,d,t,n,e,r,i,c,256,a,s),Nu}function Nu(t,n,e,r,i,o,a,s){return br("NgControlFlow"),xE(t,n,e,r,i,o,a,s),Nu}function xE(t,n,e,r,i,o,a,s){let l=R(),d=De(),c=xt(d.consts,o);fo(l,d,t,n,e,r,i,c,512,a,s)}function se(t,n){br("NgControlFlow");let e=R(),r=Tn(),i=e[r]!==qe?e[r]:-1,o=i!==-1?Ms(e,Ae+i):void 0,a=0;if(Mt(e,r,t)){let s=w(null);try{if(o!==void 0&&Ig(o,a),t!==-1){let l=Ae+t,d=Ms(e,l),c=Kc(e[M],l),u=Ng(d,c,e),m=ho(e,c,n,{dehydratedView:u});go(d,m,a,Jr(c,u))}}finally{w(s)}}else if(o!==void 0){let s=xg(o,a);s!==void 0&&(s[xe]=n)}}var qc=class{lContainer;$implicit;$index;constructor(n,e,r){this.lContainer=n,this.$implicit=e,this.$index=r}get $count(){return this.lContainer.length-Ie}};function Au(t){return t}function Tu(t,n){return n}var Yc=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,r){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=r}};function Yt(t,n,e,r,i,o,a,s,l,d,c,u,m){br("NgControlFlow");let p=R(),h=De(),_=l!==void 0,I=R(),V=s?a.bind(I[Ge][xe]):a,Z=new Yc(_,V);I[Ae+t]=Z,fo(p,h,t+1,n,e,r,i,xt(h.consts,o),256),_&&fo(p,h,t+2,l,d,c,u,xt(h.consts,m),512)}var Zc=class extends Gc{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,r){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=r}get length(){return this.lContainer.length-Ie}at(n){return this.getLView(n)[xe].$implicit}attach(n,e){let r=e[Nn];this.needsIndexUpdate||=n!==this.length,go(this.lContainer,e,n,Jr(this.templateTNode,r)),IE(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,ME(this.lContainer,n),NE(this.lContainer,n)}create(n,e){let r=Ds(this.lContainer,this.templateTNode.tView.ssrId);return ho(this.hostLView,this.templateTNode,new qc(this.lContainer,e,n),{dehydratedView:r})}destroy(n){Rs(n[M],n)}updateValue(n,e){this.getLView(n)[xe].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[xe].$index=n}getLView(n){return AE(this.lContainer,n)}};function Zt(t){let n=w(null),e=It();try{let r=R(),i=r[M],o=r[e],a=e+1,s=Ms(r,a);if(o.liveCollection===void 0){let d=Kc(i,a);o.liveCollection=new Zc(s,r,d)}else o.liveCollection.reset();let l=o.liveCollection;if(SE(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let d=Tn(),c=l.length===0;if(Mt(r,d,c)){let u=e+2,m=Ms(r,u);if(c){let p=Kc(i,u),h=Ng(m,p,r),_=ho(r,p,void 0,{dehydratedView:h});go(m,_,0,Jr(p,h))}else i.firstUpdatePass&&_w(m),Ig(m,0)}}}finally{w(n)}}function Ms(t,n){return t[n]}function IE(t,n){if(t.length<=Ie)return;let e=Ie+n,r=t[e];r&&MC(r)}function ME(t,n){if(t.length<=Ie)return;let e=Ie+n,r=t[e];r&&IC(r)}function NE(t,n){return co(t,n)}function AE(t,n){return xg(t,n)}function Kc(t,n){return Ka(t,n)}function re(t,n,e){let r=R(),i=Tn();if(Mt(r,i,n)){let o=De(),a=Ji();sg(a,r,t,n,r[ue],e)}return re}function Qc(t,n,e,r,i){yu(n,t,e,i?"class":"style",r)}function v(t,n,e,r){let i=R(),o=i[M],a=t+Ae,s=o.firstCreatePass?Lg(a,i,2,n,fg,ec(),e,r):o.data[a];if(an(s)){let l=i[zt].tracingService;if(l&&l.componentCreate){let d=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(kg(d),()=>(dh(t,n,i,s,r),v),d.type)}}return dh(t,n,i,s,r),v}function dh(t,n,e,r,i){if(pg(r,e,t,n,iy),Zi(r)){let o=e[M];ag(o,e,r),zh(o,r,e)}i!=null&&Ps(e,r)}function D(){let t=De(),n=je(),e=mg(n);return t.firstCreatePass&&Vg(t,e),nc(e)&&rc(),Jd(),e.classesWithoutHost!=null&&FD(e)&&Qc(t,e,R(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&PD(e)&&Qc(t,e,R(),e.stylesWithoutHost,!1),D}function Me(t,n,e,r){return v(t,n,e,r),D(),Me}function ve(t,n,e,r){let i=R(),o=i[M],a=t+Ae,s=o.firstCreatePass?Lw(a,o,2,n,e,r):o.data[a];return pg(s,i,t,n,iy),r!=null&&Ps(i,s),ve}function Ce(){let t=je(),n=mg(t);return nc(n)&&rc(),Jd(),Ce}function ct(t,n,e,r){return ve(t,n,e,r),Ce(),ct}var iy=(t,n,e,r,i)=>(as(!0),Uh(n[ue],r,cc()));function oi(){return R()}function yt(t,n,e){let r=R(),i=Tn();if(Mt(r,i,n)){let o=De(),a=Ji();lg(a,r,t,n,r[ue],e)}return yt}function ee(t,n,e){let r=R(),i=De(),o=je();return oy(i,r,r[ue],o,t,n,e),ee}function ai(t,n,e){let r=R(),i=De(),o=je();return(o.type&3||e)&&Rg(o,i,r,e,r[ue],t,n,hs(o,r,n)),ai}function oy(t,n,e,r,i,o,a){let s=!0,l=null;if((r.type&3||a)&&(l??=hs(r,n,o),Rg(r,t,n,a,e,i,o,l)&&(s=!1)),s){let d=r.outputs?.[i],c=r.hostDirectiveOutputs?.[i];if(c&&c.length)for(let u=0;u<c.length;u+=2){let m=c[u],p=c[u+1];l??=hs(r,n,o),eh(r,n,m,p,i,l)}if(d&&d.length)for(let u of d)l??=hs(r,n,o),eh(r,n,u,i,i,l)}}function z(t=1){return wm(t)}function TE(t,n){let e=null,r=gC(t);for(let i=0;i<n.length;i++){let o=n[i];if(o==="*"){e=i;continue}if(r===null?Yh(t,o,!0):_C(r,o))return i}return e}function et(t){let n=R()[Ge][Be];if(!n.projection){let e=t?t.length:1,r=n.projection=Zp(e,null),i=r.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let a=t?TE(o,t):0;a!==null&&(i[a]?i[a].projectionNext=o:r[a]=o,i[a]=o)}o=o.next}}}function fe(t,n=0,e,r,i,o){let a=R(),s=De(),l=r?t+1:null;l!==null&&fo(a,s,l,r,i,o,null,e);let d=ri(s,Ae+t,16,null,e||null);d.projection===null&&(d.projection=n),ac();let u=!a[Nn]||tc();a[Ge][Be].projection[d.projection]===null&&l!==null?kE(a,s,l):u&&!As(d)&&VC(s,a,d)}function kE(t,n,e){let r=Ae+e,i=n.data[r],o=t[r],a=Ds(o,i.tView.ssrId),s=ho(t,i,void 0,{dehydratedView:a});go(o,s,0,Jr(i,a))}function Pn(t,n,e,r){return Wg(t,n,e,r),Pn}function Ye(t,n,e){return Gg(t,n,e),Ye}function te(t){let n=R(),e=De(),r=ns();Xi(r+1);let i=wu(e,r);if(t.dirty&&am(n)===((i.metadata.flags&2)===2)){if(i.matches===null)t.reset([]);else{let o=Yg(n,r);t.reset(o,Ah),t.notifyOnChanges()}return!0}return!1}function ne(){return Cu(R(),ns())}function Vs(t,n,e,r,i){return Kg(n,Wg(t,e,r,i)),Vs}function Bs(t,n,e,r){return Kg(t,Gg(n,e,r)),Bs}function js(t=1){Xi(ns()+t)}function si(t){let n=mm();return om(n,Ae+t)}function cs(t,n){return t<<17|n<<2}function yr(t){return t>>17&32767}function RE(t){return(t&2)==2}function OE(t,n){return t&131071|n<<17}function Xc(t){return t|2}function ti(t){return(t&131068)>>2}function Cc(t,n){return t&-131069|n<<2}function FE(t){return(t&1)===1}function Jc(t){return t|1}function PE(t,n,e,r,i,o){let a=o?n.classBindings:n.styleBindings,s=yr(a),l=ti(a);t[r]=e;let d=!1,c;if(Array.isArray(e)){let u=e;c=u[1],(c===null||Lr(u,c)>0)&&(d=!0)}else c=e;if(i)if(l!==0){let m=yr(t[s+1]);t[r+1]=cs(m,s),m!==0&&(t[m+1]=Cc(t[m+1],r)),t[s+1]=OE(t[s+1],r)}else t[r+1]=cs(s,0),s!==0&&(t[s+1]=Cc(t[s+1],r)),s=r;else t[r+1]=cs(l,0),s===0?s=r:t[l+1]=Cc(t[l+1],r),l=r;d&&(t[r+1]=Xc(t[r+1])),ch(t,c,r,!0),ch(t,c,r,!1),LE(n,c,t,r,o),a=cs(s,l),o?n.classBindings=a:n.styleBindings=a}function LE(t,n,e,r,i){let o=i?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&Lr(o,n)>=0&&(e[r+1]=Jc(e[r+1]))}function ch(t,n,e,r){let i=t[e+1],o=n===null,a=r?yr(i):ti(i),s=!1;for(;a!==0&&(s===!1||o);){let l=t[a],d=t[a+1];VE(l,n)&&(s=!0,t[a+1]=r?Jc(d):Xc(d)),a=r?yr(d):ti(d)}s&&(t[e+1]=r?Xc(i):Jc(i))}function VE(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?Lr(t,n)>=0:!1}var Ft={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function BE(t){return t.substring(Ft.key,Ft.keyEnd)}function jE(t){return HE(t),ay(t,sy(t,0,Ft.textEnd))}function ay(t,n){let e=Ft.textEnd;return e===n?-1:(n=Ft.keyEnd=zE(t,Ft.key=n,e),sy(t,n,e))}function HE(t){Ft.key=0,Ft.keyEnd=0,Ft.value=0,Ft.valueEnd=0,Ft.textEnd=t.length}function sy(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function zE(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function hn(t,n,e){return ly(t,n,e,!1),hn}function q(t,n){return ly(t,n,null,!0),q}function gn(t){$E(KE,UE,t,!0)}function UE(t,n){for(let e=jE(n);e>=0;e=ay(n,e))Wa(t,BE(n),!0)}function ly(t,n,e,r){let i=R(),o=De(),a=Wr(2);if(o.firstUpdatePass&&cy(o,t,a,r),n!==qe&&Mt(i,a,n)){let s=o.data[It()];uy(o,s,i,i[ue],t,i[a+1]=XE(n,e),r,a)}}function $E(t,n,e,r){let i=De(),o=Wr(2);i.firstUpdatePass&&cy(i,null,o,r);let a=R();if(e!==qe&&Mt(a,o,e)){let s=i.data[It()];if(fy(s,r)&&!dy(i,o)){let l=r?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=ja(l,e||"")),Qc(i,s,a,e,r)}else QE(i,s,a,a[ue],a[o+1],a[o+1]=ZE(t,n,e),r,o)}}function dy(t,n){return n>=t.expandoStartIndex}function cy(t,n,e,r){let i=t.data;if(i[e+1]===null){let o=i[It()],a=dy(t,e);fy(o,r)&&n===null&&!a&&(n=!1),n=GE(i,o,n,r),PE(i,o,n,e,a,r)}}function GE(t,n,e,r){let i=_m(t),o=r?n.residualClasses:n.residualStyles;if(i===null)(r?n.classBindings:n.styleBindings)===0&&(e=wc(null,t,n,e,r),e=po(e,n.attrs,r),o=null);else{let a=n.directiveStylingLast;if(a===-1||t[a]!==i)if(e=wc(i,t,n,e,r),o===null){let l=WE(t,n,r);l!==void 0&&Array.isArray(l)&&(l=wc(null,t,n,l[1],r),l=po(l,n.attrs,r),qE(t,n,r,l))}else o=YE(t,n,r)}return o!==void 0&&(r?n.residualClasses=o:n.residualStyles=o),e}function WE(t,n,e){let r=e?n.classBindings:n.styleBindings;if(ti(r)!==0)return t[yr(r)]}function qE(t,n,e,r){let i=e?n.classBindings:n.styleBindings;t[yr(i)]=r}function YE(t,n,e){let r,i=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<i;o++){let a=t[o].hostAttrs;r=po(r,a,e)}return po(r,n.attrs,e)}function wc(t,n,e,r,i){let o=null,a=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<a&&(o=n[s],r=po(r,o.hostAttrs,i),o!==t);)s++;return t!==null&&(e.directiveStylingLast=s),r}function po(t,n,e){let r=e?1:2,i=-1;if(n!==null)for(let o=0;o<n.length;o++){let a=n[o];typeof a=="number"?i=a:i===r&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Wa(t,a,e?!0:n[++o]))}return t===void 0?null:t}function ZE(t,n,e){if(e==null||e==="")return Xe;let r=[],i=ao(e);if(Array.isArray(i))for(let o=0;o<i.length;o++)t(r,i[o],!0);else if(i instanceof Set)for(let o of i)t(r,o,!0);else if(typeof i=="object")for(let o in i)Object.hasOwn(i,o)&&t(r,o,i[o]);else typeof i=="string"&&n(r,i);return r}function KE(t,n,e){let r=String(n);r!==""&&!r.includes(" ")&&Wa(t,r,e)}function QE(t,n,e,r,i,o,a,s){i===qe&&(i=Xe);let l=0,d=0,c=0<i.length?i[0]:null,u=0<o.length?o[0]:null;for(;c!==null||u!==null;){let m=l<i.length?i[l+1]:void 0,p=d<o.length?o[d+1]:void 0,h=null,_;c===u?(l+=2,d+=2,m!==p&&(h=u,_=p)):u===null||c!==null&&c<u?(l+=2,h=c):(d+=2,h=u,_=p),h!==null&&uy(t,n,e,r,h,_,a,s),c=l<i.length?i[l]:null,u=d<o.length?o[d]:null}}function uy(t,n,e,r,i,o,a,s){if(!(n.type&3))return;let l=t.data,d=l[s+1],c=FE(d)?uh(l,n,e,i,ti(d),a):void 0;if(!Ns(c)){Ns(o)||RE(d)&&(o=uh(l,null,e,i,s,a));let u=Yd(It(),e);jC(r,a,u,i,o)}}function uh(t,n,e,r,i,o){let a=n===null,s;for(;i>0;){let l=t[i],d=Array.isArray(l),c=d?l[1]:l,u=c===null,m=e[i+1];m===qe&&(m=u?Xe:void 0);let p=u?qa(m,r):c===r?m:void 0;if(d&&!Ns(p)&&(p=qa(l,r)),Ns(p)&&(s=p,a))return s;let h=t[i+1];i=a?yr(h):ti(h)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(s=qa(l,r))}return s}function Ns(t){return t!==void 0}function XE(t,n){return t==null||t===""||(typeof n=="string"?t=ao(t)+n:typeof t=="object"&&(t=Ba(ao(t)))),t}function fy(t,n){return(t.flags&(n?8:16))!==0}function Y(t,n=""){let e=R(),r=De(),i=t+Ae,o=r.firstCreatePass?ri(r,i,1,n,null):r.data[i],a=JE(r,e,o,n);e[i]=a,os()&&fu(r,e,a,o),Gr(o,!1)}var JE=(t,n,e,r)=>(as(!0),aC(n[ue],r));function eS(t,n,e,r=""){return Mt(t,Tn(),e)?n+Dt(e)+r:qe}function tS(t,n,e,r,i,o=""){let a=es(),s=ws(t,a,e,i);return Wr(2),s?n+Dt(e)+r+Dt(i)+o:qe}function nS(t,n,e,r,i,o,a,s=""){let l=es(),d=Ew(t,l,e,i,a);return Wr(3),d?n+Dt(e)+r+Dt(i)+o+Dt(a)+s:qe}function rS(t,n,e,r,i,o,a,s,l,d=""){let c=es(),u=Sw(t,c,e,i,a,l);return Wr(4),u?n+Dt(e)+r+Dt(i)+o+Dt(a)+s+Dt(l)+d:qe}function st(t){return lt("",t),st}function lt(t,n,e){let r=R(),i=eS(r,t,n,e);return i!==qe&&Us(r,It(),i),lt}function Ln(t,n,e,r,i){let o=R(),a=tS(o,t,n,e,r,i);return a!==qe&&Us(o,It(),a),Ln}function Hs(t,n,e,r,i,o,a){let s=R(),l=nS(s,t,n,e,r,i,o,a);return l!==qe&&Us(s,It(),l),Hs}function zs(t,n,e,r,i,o,a,s,l){let d=R(),c=rS(d,t,n,e,r,i,o,a,s,l);return c!==qe&&Us(d,It(),c),zs}function Us(t,n,e){let r=Yd(n,t);sC(t[ue],r,e)}function li(t,n,e){ds(n)&&(n=n());let r=R(),i=Tn();if(Mt(r,i,n)){let o=De(),a=Ji();sg(a,r,t,n,r[ue],e)}return li}function yo(t,n){let e=ds(t);return e&&t.set(n),e}function di(t,n){let e=R(),r=De(),i=je();return oy(r,e,e[ue],i,t,n),di}function fh(t,n,e){let r=De();r.firstCreatePass&&py(n,r.data,r.blueprint,sn(t),e)}function py(t,n,e,r,i){if(t=Ue(t),Array.isArray(t))for(let o=0;o<t.length;o++)py(t[o],n,e,r,i);else{let o=De(),a=R(),s=je(),l=rr(t)?t:Ue(t.provide),d=zd(t),c=s.providerIndexes&1048575,u=s.directiveStart,m=s.providerIndexes>>20;if(rr(t)||!t.multi){let p=new gr(d,i,He,null),h=Sc(l,n,i?c:c+m,u);h===-1?(Mc(_s(s,a),o,l),Ec(o,t,n.length),n.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),e.push(p),a.push(p)):(e[h]=p,a[h]=p)}else{let p=Sc(l,n,c+m,u),h=Sc(l,n,c,c+m),_=p>=0&&e[p],I=h>=0&&e[h];if(i&&!I||!i&&!_){Mc(_s(s,a),o,l);let V=aS(i?oS:iS,e.length,i,r,d,t);!i&&I&&(e[h].providerFactory=V),Ec(o,t,n.length,0),n.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),e.push(V),a.push(V)}else{let V=my(e[i?h:p],d,!i&&r);Ec(o,t,p>-1?p:h,V)}!i&&r&&I&&e[h].componentProviders++}}}function Ec(t,n,e,r){let i=rr(n),o=tm(n);if(i||o){let l=(o?Ue(n.useClass):n).prototype.ngOnDestroy;if(l){let d=t.destroyHooks||(t.destroyHooks=[]);if(!i&&n.multi){let c=d.indexOf(e);c===-1?d.push(e,[r,l]):d[c+1].push(r,l)}else d.push(e,l)}}}function my(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function Sc(t,n,e,r){for(let i=e;i<r;i++)if(n[i]===t)return i;return-1}function iS(t,n,e,r,i){return eu(this.multi,[])}function oS(t,n,e,r,i){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=oo(r,r[M],this.providerFactory.index,i);a=l.slice(0,s),eu(o,a);for(let d=s;d<l.length;d++)a.push(l[d])}else a=[],eu(o,a);return a}function eu(t,n){for(let e=0;e<t.length;e++){let r=t[e];n.push(r())}return n}function aS(t,n,e,r,i,o){let a=new gr(t,e,He,null);return a.multi=[],a.index=n,a.componentProviders=0,my(a,i,r&&!e),a}function Pe(t,n){return e=>{e.providersResolver=(r,i)=>fh(r,i?i(t):t,!1),n&&(e.viewProvidersResolver=(r,i)=>fh(r,i?i(n):n,!0))}}function ku(t,n){return Ls(t,n)}var hy=(()=>{class t{applicationErrorHandler=f(Rn);appRef=f(qt);taskService=f(qr);ngZone=f(x);zonelessEnabled=f(no);tracing=f(pn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new Q;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(f(mc,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?Mm:uc;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function gy(){return[{provide:nn,useExisting:hy},{provide:x,useClass:Hi},{provide:no,useValue:!0}]}function Ze(t,n){return Oi(t,n?.equal)}function we(t){return ap(t)}function Dy(t,n){let e=Object.create(mh);e.value=t,e.transformFn=n?.transform;function r(){if(Cn(e),e.value===tu){let i=null;throw new A(-950,i)}return e.value}return r[Ve]=e,r}var ci=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>ru(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function yy(t,n){return Dy(t,n)}function SS(t){return Dy(tu,t)}var Pu=(yy.required=SS,yy);function by(t,n){return Eu(n)}function xS(t,n){return Su(n)}var bo=(by.required=xS,by);function _y(t,n){return Eu(n)}function IS(t,n){return Su(n)}var Cy=(_y.required=IS,_y);var MS=1e4;var WB=MS-1e3;var Te=(()=>{class t{static __NG_ELEMENT_ID__=NS}return t})();function NS(t){return AS(je(),R(),(t&16)===16)}function AS(t,n,e){if(an(t)&&!e){let r=St(t.index,n);return new Fn(r,r)}else if(t.type&175){let r=n[Ge];return new Fn(r,n)}return null}var Ou=new b(""),TS=new b("");function $s(t){return!t.moduleRef}function kS(t){let n=$s(t)?t.r3Injector:t.moduleRef.injector,e=n.get(x);return e.run(()=>{$s(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let r=n.get(Rn),i;if(e.runOutsideAngular(()=>{i=e.onError.subscribe({next:r})}),$s(t)){let a=()=>n.destroy(),s=t.platformInjector.get(Ou);s.add(a),n.onDestroy(()=>{i.unsubscribe(),s.delete(a)})}else{let a=()=>t.moduleRef.destroy(),s=t.platformInjector.get(Ou);s.add(a),t.moduleRef.onDestroy(()=>{io(t.allPlatformModules,t.moduleRef),i.unsubscribe(),s.delete(a)})}let o=(a,s)=>{if(!n.destroyed){if(!n.get(TS,!0)){s?.();return}a()}};return OS(r,e,n,()=>{let a=n.get(qr),s=a.add(),l=n.get(Iu);if($s(t)){let d=n.get(qt);return l.runInitializers(),l.donePromise.then(()=>(o(()=>{t.rootComponent!==void 0&&d.bootstrap(t.rootComponent)}),d)).finally(()=>{a.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(o(()=>RS?.(t.moduleRef,t.allPlatformModules),()=>t.allPlatformModules.push(t.moduleRef)),t.moduleRef)).finally(()=>{a.remove(s)})})})}var RS;function OS(t,n,e,r){try{let i=r();return vr(i)?i.catch(o=>{throw e.destroyed||n.runOutsideAngular(()=>t(o)),o}):i}catch(i){throw e.destroyed||n.runOutsideAngular(()=>t(i)),i}}var Gs=null;function FS(t=[],n){return j.create({name:n,providers:[{provide:Wi,useValue:"platform"},{provide:Ou,useValue:new Set([()=>Gs=null])},...t]})}function PS(t=[]){if(Gs)return Gs;let n=FS(t);return Gs=n,ry(),LS(n),n}function LS(t){let n=t.get(ss,null);Ya(t,()=>{n?.forEach(e=>e())})}function wy(t){let{rootComponent:n,appProviders:e,platformProviders:r,platformRef:i}=t;de(J.BootstrapApplicationStart);try{let o=i?.injector??PS(r),a=[gy(),km,...e||[]],s=new uo({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});if(i?.destroyed){let l=s.injector.get(qt);return s.injector.destroy(),Promise.resolve(l)}return kS({r3Injector:s.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{de(J.BootstrapApplicationEnd)}}function ie(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function _o(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var Ru=Symbol("NOT_SET"),Ey=new Set,VS=W(C({},Mr),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:Ru,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==Ru&&!xr(this))return this.signal;try{for(let i of this.cleanup??Ey)i()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=wn(this),r;try{r=this.userFn.apply(null,n)}finally{Gn(this,e)}return(this.value===Ru||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}}),Fu=class extends so{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,r,i,o,a=null,s){super(n,[void 0,void 0,void 0,void 0],r,!1,o.get(rt),a),this.scheduler=i;for(let l of du){let d=e[l];if(d===void 0)continue;let c=Object.create(VS);c.sequence=this,c.phase=l,c.userFn=d,c.dirty=!0,c.signal=()=>(Cn(c),c.value),c.signal[Ve]=c,c.registerCleanupFn=u=>(c.cleanup??=new Set).add(u),this.nodes[l]=c,this.hooks[l]=u=>c.phaseFn(u)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??Ey)e()}finally{En(n)}}};function Lu(t,n){let e=n?.injector??f(j),r=e.get(nn),i=e.get(ks),o=e.get(pn,null,{optional:!0});i.impl??=e.get(cu);let a=t;typeof a=="function"&&(a={mixedReadWrite:t});let s=e.get(Yr,null,{optional:!0}),l=new Fu(i.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,r,e,o?.snapshot(null),void 0);return i.impl.register(l),l}function Ws(t,n){let e=In(t),r=n.elementInjector||jr(),o=new ei(e).create(r,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(o.hostView._lView[Ur]=n.onError),o}var Sy=null;function Lt(){return Sy}function Vu(t){Sy??=t}var vo=class{},qs=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(r){return new(r||t)};static \u0275prov=le({token:t,factory:()=>f(xy),providedIn:"platform"})}return t})();var xy=(()=>{class t extends qs{_location;_history;_doc=f(P);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Lt().getBaseHref(this._doc)}onPopState(e){let r=Lt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("popstate",e,!1),()=>r.removeEventListener("popstate",e)}onHashChange(e){let r=Lt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("hashchange",e,!1),()=>r.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,r,i){this._history.pushState(e,r,i)}replaceState(e,r,i){(i===""?this.href:new URL(i,this._doc.baseURI).href)===this.href?this._history.replaceState(e,r):this._history.replaceState(e,r,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(r){return new(r||t)};static \u0275prov=le({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function Ny(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function Iy(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function Vn(t){return t&&t[0]!=="?"?`?${t}`:t}var Ys=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(r){return new(r||t)};static \u0275prov=le({token:t,factory:()=>f(jS),providedIn:"root"})}return t})(),BS=new b(""),jS=(()=>{class t extends Ys{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??f(P).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Ny(this._baseHref,e)}path(e=!1){let r=this._platformLocation.pathname+Vn(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${r}${i}`:r}pushState(e,r,i,o){let a=this.prepareExternalUrl(i+Vn(o));this._platformLocation.pushState(e,r,a)}replaceState(e,r,i,o){let a=this.prepareExternalUrl(i+Vn(o));this._platformLocation.replaceState(e,r,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(r){return new(r||t)(U(qs),U(BS,8))};static \u0275prov=le({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Zs=(()=>{class t{_subject=new S;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let r=this._locationStrategy.getBaseHref();this._basePath=US(Iy(My(r))),this._locationStrategy.onPopState(i=>{let o={url:this.path(!0),pop:!0,state:i.state,type:i.type};i.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,r=""){return this.path()==this.normalize(e+Vn(r))}normalize(e){return t.stripTrailingSlash(zS(this._basePath,My(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,r="",i=null){this._locationStrategy.pushState(i,"",e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Vn(r)),i)}replaceState(e,r="",i=null){this._locationStrategy.replaceState(i,"",e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Vn(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(e);r>-1&&this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",r){this._urlChangeListeners.forEach(i=>i(e,r))}subscribe(e,r,i){return this._subject.subscribe({next:e,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=Vn;static joinWithSlash=Ny;static stripTrailingSlash=Iy;static \u0275fac=function(r){return new(r||t)(U(Ys))};static \u0275prov=le({token:t,factory:()=>HS(),providedIn:"root"})}return t})();function HS(){return new Zs(U(Ys))}function zS(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function My(t){return t.replace(/\/index\.html$/,"")}function US(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var Bu=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=f(j);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,r,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,i):!1,get:(e,r,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,i)}})}static \u0275fac=function(r){return new(r||t)(He(gt))};static \u0275dir=O({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Le]})}return t})();function ju(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let r=e.indexOf("="),[i,o]=r==-1?[e,""]:[e.slice(0,r),e.slice(r+1)];if(i.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var Hu="browser";function Ay(t){return t===Hu}var Do=class{_doc;constructor(n){this._doc=n}manager},Ks=(()=>{class t extends Do{constructor(e){super(e)}supports(e){return!0}addEventListener(e,r,i,o){return e.addEventListener(r,i,o),()=>this.removeEventListener(e,r,i,o)}removeEventListener(e,r,i,o){return e.removeEventListener(r,i,o)}static \u0275fac=function(r){return new(r||t)(U(P))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})(),Js=new b(""),Gu=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,r){this._zone=r,e.forEach(a=>{a.manager=this});let i=e.filter(a=>!(a instanceof Ks));this._plugins=i.slice().reverse();let o=e.find(a=>a instanceof Ks);o&&this._plugins.push(o)}addEventListener(e,r,i,o){return this._findPluginFor(r).addEventListener(e,r,i,o)}getZone(){return this._zone}_findPluginFor(e){let r=this._eventNameToPlugin.get(e);if(r)return r;if(r=this._plugins.find(o=>o.supports(e)),!r)throw new A(-5101,!1);return this._eventNameToPlugin.set(e,r),r}static \u0275fac=function(r){return new(r||t)(U(Js),U(x))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})(),zu="ng-app-id";function Ty(t){for(let n of t)n.remove()}function ky(t,n){let e=n.createElement("style");return e.textContent=t,e}function WS(t,n,e,r){let i=t.head?.querySelectorAll(`style[${zu}="${n}"],link[${zu}="${n}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(zu),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function $u(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Wu=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,r,i,o={}){this.doc=e,this.appId=r,this.nonce=i,WS(e,r,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,r){for(let i of e)this.addUsage(i,this.inline,ky);r?.forEach(i=>this.addUsage(i,this.external,$u))}removeStyles(e,r){for(let i of e)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,r,i){let o=r.get(e);o?o.usage++:r.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,i(e,this.doc)))})}removeUsage(e,r){let i=r.get(e);i&&(i.usage--,i.usage<=0&&(Ty(i.elements),r.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])Ty(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(e,ky(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(e,$u(r,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let r of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of r.elements)o.parentNode===e?o.remove():i.push(o);r.elements=i}}addElement(e,r){return this.nonce&&r.setAttribute("nonce",this.nonce),e.appendChild(r)}static \u0275fac=function(r){return new(r||t)(U(P),U(ln),U(mr,8),U(pr))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})(),Uu={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},qu=/%COMP%/g;var Oy="%COMP%",qS=`_nghost-${Oy}`,YS=`_ngcontent-${Oy}`,ZS=!0,KS=new b("",{factory:()=>ZS}),QS=new b("");function XS(t){return YS.replace(qu,t)}function JS(t){return qS.replace(qu,t)}function Fy(t,n){return n.map(e=>e.replace(qu,t))}var Yu=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,r,i,o,a,s,l=null,d=null,c=null){this.eventManager=e,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=d,this.cssVarNamespace=c??"",this.defaultRenderer=new Co(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,r){if(!e||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,r);return i instanceof Xs?i.applyToHost(e):i instanceof wo&&i.applyStyles(),i}getOrCreateRenderer(e,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,d=this.sharedStylesHost,c=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case Pt.Emulated:o=new Xs(l,d,r,this.appId,c,a,s,u,this.cssVarNamespace);break;case Pt.ShadowDom:return new Qs(l,e,r,a,s,this.nonce,u,this.cssVarNamespace,d);case Pt.ExperimentalIsolatedShadowDom:return new Qs(l,e,r,a,s,this.nonce,u,this.cssVarNamespace);default:o=new wo(l,d,r,c,a,s,u,this.cssVarNamespace);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(r){return new(r||t)(U(Gu),U(_r),U(ln),U(KS),U(P),U(x),U(mr),U(pn,8),U(QS,8))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})(),Co=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,r,i,o=""){this.eventManager=n,this.doc=e,this.ngZone=r,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(Uu[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(Ry(n)?n.content:n).appendChild(e)}insertBefore(n,e,r){if(n){let i=Ry(n)?n.content:n;try{i.insertBefore(e,r)}catch(o){throw r!=null&&r.parentNode!==i?new A(-5106,!1):o}}}removeChild(n,e){e.remove()}selectRootElement(n,e){let r=typeof n=="string"?this.doc.querySelector(n):n;if(!r)throw new A(-5104,!1);return e||(r.textContent=""),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,r,i){if(i){e=i+":"+e;let o=Uu[i];o?n.setAttributeNS(o,e,r):n.setAttribute(e,r)}else n.setAttribute(e,r)}removeAttribute(n,e,r){if(r){let i=Uu[r];i?n.removeAttributeNS(i,e):n.removeAttribute(`${r}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,r,i){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||i&(Wt.DashCase|Wt.Important)?n.style.setProperty(e,r,i&Wt.Important?"important":""):n.style[e]=r}removeStyle(n,e,r){let i=e.startsWith("--");i&&(e=e.replace("%NS%",this.cssVarNamespace)),i||r&Wt.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,r){n!=null&&(n[e]=r)}setValue(n,e){n.nodeValue=e}listen(n,e,r,i){if(typeof n=="string"&&(n=Lt().getGlobalEventTarget(this.doc,n),!n))throw new A(-5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,i)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function Ry(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var Qs=class extends Co{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,r,i,o,a,s,l,d){super(n,i,o,s,l),this.hostEl=e,this.sharedStylesHost=d,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let c=r.styles;c=Fy(r.id,c).map(m=>m.replace(/%NS%/g,l));for(let m of c){let p=document.createElement("style");a&&p.setAttribute("nonce",a),p.textContent=m,this.shadowRoot.appendChild(p)}let u=r.getExternalStyles?.();if(u)for(let m of u){let p=$u(m,i);a&&p.setAttribute("nonce",a),this.shadowRoot.appendChild(p)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,r){return super.insertBefore(this.nodeOrShadowRoot(n),e,r)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},wo=class extends Co{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,r,i,o,a,s,l,d){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let c=r.styles,u=d?Fy(d,c):c;this.styles=u.map(m=>m.replace(/%NS%/g,l)),this.styleUrls=r.getExternalStyles?.(d)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&lu.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Xs=class extends wo{contentAttr;hostAttr;constructor(n,e,r,i,o,a,s,l,d){let c=i+"-"+r.id;super(n,e,r,o,a,s,l,d,c),this.contentAttr=XS(c),this.hostAttr=JS(c)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let r=super.createElement(n,e);return super.setAttribute(r,this.contentAttr,""),r}};var el=class t extends vo{supportsDOMEvents=!0;static makeCurrent(){Vu(new t)}onAndCancel(n,e,r,i){return n.addEventListener(e,r,i),()=>{n.removeEventListener(e,r,i)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=ex();return e==null?null:tx(e)}resetBaseElement(){Eo=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return ju(document.cookie,n)}},Eo=null;function ex(){return Eo=Eo||document.head.querySelector("base"),Eo?Eo.getAttribute("href"):null}function tx(t){return new URL(t,document.baseURI).pathname}var Py=["alt","control","meta","shift"],nx={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},rx={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},Ly=(()=>{class t extends Do{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,r,i,o){let a=t.parseEventName(r),s=t.eventCallback(a.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Lt().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let r=e.toLowerCase().split("."),i=r.shift();if(r.length===0||!(i==="keydown"||i==="keyup"))return null;let o=t._normalizeKey(r.pop()),a="",s=r.indexOf("code");if(s>-1&&(r.splice(s,1),a="code."),Py.forEach(d=>{let c=r.indexOf(d);c>-1&&(r.splice(c,1),a+=d+".")}),a+=o,r.length!=0||o.length===0)return null;let l={};return l.domEventName=i,l.fullKey=a,l}static matchEventFullKeyCode(e,r){let i=nx[e.key]||e.key,o="";return r.indexOf("code.")>-1&&(i=e.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),Py.forEach(a=>{if(a!==i){let s=rx[a];s(e)&&(o+=a+".")}}),o+=i,o===r)}static eventCallback(e,r,i){return o=>{t.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>r(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(r){return new(r||t)(U(P))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})();async function Zu(t,n,e){let r=C({rootComponent:t},ix(n,e));return wy(r)}function ix(t,n){return{platformRef:n?.platformRef,appProviders:[...dx,...t?.providers??[]],platformProviders:lx}}function ox(){el.makeCurrent()}function ax(){return new jt}function sx(){return ou(document),document}var lx=[{provide:pr,useValue:Hu},{provide:ss,useValue:ox,multi:!0},{provide:P,useFactory:sx}];var dx=[{provide:Wi,useValue:"root"},{provide:jt,useFactory:ax},{provide:Js,useClass:Ks,multi:!0},{provide:Js,useClass:Ly,multi:!0},Yu,{provide:_r,useClass:Wu},{provide:Wu,useExisting:_r},Gu,{provide:Oe,useExisting:Yu},[]];var Ku=new b("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>f(ii)}),ui="Method not implemented",ze=class{locale;_localeChanges=new S;localeChanges=this._localeChanges;setTime(n,e,r,i){throw new Error(ui)}getHours(n){throw new Error(ui)}getMinutes(n){throw new Error(ui)}getSeconds(n){throw new Error(ui)}parseTime(n,e){throw new Error(ui)}addSeconds(n,e){throw new Error(ui)}getValidDateOrNull(n){return this.isDateInstance(n)&&this.isValid(n)?n:null}deserialize(n){return n==null||this.isDateInstance(n)&&this.isValid(n)?n:this.invalid()}setLocale(n){this.locale=n,this._localeChanges.next()}compareDate(n,e){return this.getYear(n)-this.getYear(e)||this.getMonth(n)-this.getMonth(e)||this.getDate(n)-this.getDate(e)}compareTime(n,e){return this.getHours(n)-this.getHours(e)||this.getMinutes(n)-this.getMinutes(e)||this.getSeconds(n)-this.getSeconds(e)}sameDate(n,e){if(n&&e){let r=this.isValid(n),i=this.isValid(e);return r&&i?!this.compareDate(n,e):r==i}return n==e}sameTime(n,e){if(n&&e){let r=this.isValid(n),i=this.isValid(e);return r&&i?!this.compareTime(n,e):r==i}return n==e}clampDate(n,e,r){return e&&this.compareDate(n,e)<0?e:r&&this.compareDate(n,r)>0?r:n}},Bn=new b("mat-date-formats");var Vy=(()=>{class t{isErrorState(e,r){return!!(e&&e.invalid&&(e.touched||r&&r.submitted))}isSignalErrorState(e){if(!e)return!1;let r=e().invalid(),i=e().touched();return r&&i}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var Qu;try{Qu=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Qu=!1}var oe=(()=>{class t{_platformId=f(pr);isBrowser=this._platformId?Ay(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Qu)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function Xu(t){return Array.isArray(t)?t:[t]}var By=new Set,Dr,So=(()=>{class t{_platform=f(oe);_nonce=f(mr,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):ux}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&cx(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function cx(t,n){if(!By.has(t))try{Dr||(Dr=document.createElement("style"),n&&Dr.setAttribute("nonce",n),Dr.setAttribute("type","text/css"),document.head.appendChild(Dr)),Dr.sheet&&(Dr.sheet.insertRule(`@media ${t.replace(/[{}]/g,"")} {body{ }}`,0),By.add(t))}catch(e){console.error(e)}}function ux(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var fx=new b("MATERIAL_ANIMATIONS"),jy=null;function px(){return f(fx,{optional:!0})?.animationsDisabled||f(to,{optional:!0})==="NoopAnimations"?"di-disabled":(jy??=f(So).matchMedia("(prefers-reduced-motion)").matches,jy?"reduced-motion":"enabled")}function tt(){return px()!=="enabled"}function xo(t){return t.buttons===0||t.detail===0}function Io(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Ju;function Hy(){if(Ju==null){let t=typeof document<"u"?document.head:null;Ju=!!(t&&(t.createShadowRoot||t.attachShadow))}return Ju}function ef(t){if(Hy()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function fi(){let t=typeof document<"u"&&document?document.activeElement:null;for(;t&&t.shadowRoot;){let n=t.shadowRoot.activeElement;if(n===t)break;t=n}return t}function ut(t){if(t.composedPath)try{return t.composedPath()[0]}catch{}return t.target}var Mo;function zy(){if(Mo==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Mo=!0}))}finally{Mo=Mo||!1}return Mo}function pi(t){return zy()?t:!!t.capture}function bt(t){return t instanceof k?t.nativeElement:t}var Uy=new b("cdk-input-modality-detector-options"),$y={ignoreKeys:[18,17,224,91,16]},Gy=650,tf={passive:!0,capture:!0},Wy=(()=>{class t{_platform=f(oe);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Kn(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(r=>r===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=ut(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Gy||(this._modality.next(xo(e)?"keyboard":"mouse"),this._mostRecentTarget=ut(e))};_onTouchstart=e=>{if(Io(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=ut(e)};constructor(){let e=f(x),r=f(P),i=f(Uy,{optional:!0});if(this._options=C(C({},$y),i),this.modalityDetected=this._modality.pipe(yd(1)),this.modalityChanged=this.modalityDetected.pipe(ka()),this._platform.isBrowser){let o=f(Oe).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(r,"keydown",this._onKeydown,tf),o.listen(r,"mousedown",this._onMousedown,tf),o.listen(r,"touchstart",this._onTouchstart,tf)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),No=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(No||{}),qy=new b("cdk-focus-monitor-default-options"),tl=pi({passive:!0,capture:!0}),jn=(()=>{class t{_ngZone=f(x);_platform=f(oe);_inputModalityDetector=f(Wy);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=f(P);_stopInputModalityDetector=new S;constructor(){let e=f(qy,{optional:!0});this._detectionMode=e?.detectionMode||No.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let r=ut(e);for(let i=r;i;i=i.parentElement)e.type==="focus"?this._onFocus(e,i):this._onBlur(e,i)};monitor(e,r=!1){let i=bt(e);if(!this._platform.isBrowser||i.nodeType!==1)return Xt();let o=ef(i)||this._document,a=this._elementInfo.get(i);if(a)return r&&(a.checkChildren=!0),a.subject;let s={checkChildren:r,subject:new S,rootNode:o};return this._elementInfo.set(i,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let r=bt(e),i=this._elementInfo.get(r);i&&(i.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(i))}focusVia(e,r,i){let o=bt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,r,l)):(this._setOrigin(r),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((e,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===No.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,r){e.classList.toggle("cdk-focused",!!r),e.classList.toggle("cdk-touch-focused",r==="touch"),e.classList.toggle("cdk-keyboard-focused",r==="keyboard"),e.classList.toggle("cdk-mouse-focused",r==="mouse"),e.classList.toggle("cdk-program-focused",r==="program")}_setOrigin(e,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&r,this._detectionMode===No.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?Gy:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(e,r){let i=this._elementInfo.get(r),o=ut(e);!i||!i.checkChildren&&r!==o||this._originChanged(r,this._getFocusOrigin(o),i)}_onBlur(e,r){let i=this._elementInfo.get(r);!i||i.checkChildren&&e.relatedTarget instanceof Node&&r.contains(e.relatedTarget)||(this._setClasses(r),this._emitOrigin(i,null))}_emitOrigin(e,r){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(r))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let r=e.rootNode,i=this._rootNodeFocusListenerCount.get(r)||0;i||this._ngZone.runOutsideAngular(()=>{r.addEventListener("focus",this._rootNodeFocusAndBlurListener,tl),r.addEventListener("blur",this._rootNodeFocusAndBlurListener,tl)}),this._rootNodeFocusListenerCount.set(r,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Qe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let r=e.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let i=this._rootNodeFocusListenerCount.get(r);i>1?this._rootNodeFocusListenerCount.set(r,i-1):(r.removeEventListener("focus",this._rootNodeFocusAndBlurListener,tl),r.removeEventListener("blur",this._rootNodeFocusAndBlurListener,tl),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,r,i){this._setClasses(e,r),this._emitOrigin(i,r),this._lastFocusOrigin=r}_getClosestElementsInfo(e){let r=[];return this._elementInfo.forEach((i,o)=>{(o===e||i.checkChildren&&o.contains(e))&&r.push([o,i])}),r}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:r,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!r||r===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(r))return!0}return!1}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),nf=(()=>{class t{_elementRef=f(k);_focusMonitor=f(jn);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new E;get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let e=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(e,e.nodeType===1&&e.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(r=>{this._focusOrigin=r,this.cdkFocusChange.emit(r)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return t})();var nl=new WeakMap,ke=(()=>{class t{_appRef;_injector=f(j);_environmentInjector=f($e);load(e){let r=this._appRef=this._appRef||this._injector.get(qt),i=nl.get(r);i||(i={loaders:new Set,refs:[]},nl.set(r,i),r.onDestroy(()=>{nl.get(r)?.refs.forEach(o=>o.destroy()),nl.delete(r)})),i.loaders.has(e)||(i.loaders.add(e),i.refs.push(Ws(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var yn=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return t})();var Zy=(()=>{class t{_platform=f(oe);isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return hx(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let r=mx(wx(e));if(r&&(Yy(r)===-1||!this.isVisible(r)))return!1;let i=e.nodeName.toLowerCase(),o=Yy(e);return e.hasAttribute("contenteditable")?o!==-1:i==="iframe"||i==="object"||this._platform.WEBKIT&&this._platform.IOS&&!Dx(e)?!1:i==="audio"?e.hasAttribute("controls")?o!==-1:!1:i==="video"?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,r){return Cx(e)&&!this.isDisabled(e)&&(r?.ignoreInert||!e.closest?.("[inert]"))&&(r?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function mx(t){try{return t.frameElement}catch{return null}}function hx(t){return!!(t.offsetWidth||t.offsetHeight||typeof t.getClientRects=="function"&&t.getClientRects().length)}function gx(t){let n=t.nodeName.toLowerCase();return n==="input"||n==="select"||n==="button"||n==="textarea"}function yx(t){return _x(t)&&t.type=="hidden"}function bx(t){return vx(t)&&t.hasAttribute("href")}function _x(t){return t.nodeName.toLowerCase()=="input"}function vx(t){return t.nodeName.toLowerCase()=="a"}function Ky(t){if(!t.hasAttribute("tabindex")||t.tabIndex===void 0)return!1;let n=t.getAttribute("tabindex");return!!(n&&!isNaN(parseInt(n,10)))}function Yy(t){if(!Ky(t))return null;let n=parseInt(t.getAttribute("tabindex")||"",10);return isNaN(n)?-1:n}function Dx(t){let n=t.nodeName.toLowerCase(),e=n==="input"&&t.type;return e==="text"||e==="password"||n==="select"||n==="textarea"}function Cx(t){return yx(t)?!1:gx(t)||bx(t)||t.hasAttribute("contenteditable")||Ky(t)}function wx(t){return t.ownerDocument&&t.ownerDocument.defaultView||window}var rl=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_enabled=!0;constructor(n,e,r,i,o=!1,a){this._element=n,this._checker=e,this._ngZone=r,this._document=i,this._injector=a,o||this.attachAnchors()}destroy(){let n=this._startAnchor,e=this._endAnchor;n&&(n.removeEventListener("focus",this.startAnchorListener),n.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(n)))})}focusFirstTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(n)))})}focusLastTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(n)))})}_getRegionBoundary(n){let e=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let r=this._getFirstTabbableElement(e);return r?.focus(n),!!r}return e.focus(n),!0}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let e=this._getRegionBoundary("start");return e&&e.focus(n),!!e}focusLastTabbableElement(n){let e=this._getRegionBoundary("end");return e&&e.focus(n),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let r=0;r<e.length;r++){let i=e[r].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[r]):null;if(i)return i}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let r=e.length-1;r>=0;r--){let i=e[r].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[r]):null;if(i)return i}return null}_createAnchor(){let n=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add("cdk-visually-hidden"),n.classList.add("cdk-focus-trap-anchor"),n.setAttribute("aria-hidden","true"),n}_toggleAnchorTabIndex(n,e){n?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_executeOnStable(n){Je(n,{injector:this._injector})}},Ex=(()=>{class t{_checker=f(Zy);_ngZone=f(x);_document=f(P);_injector=f(j);constructor(){f(ke).load(yn)}create(e,r=!1){return new rl(e,this._checker,this._ngZone,this._document,r,this._injector)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),rf=(()=>{class t{_elementRef=f(k);_focusTrapFactory=f(Ex);focusTrap=void 0;_previouslyFocusedElement=null;get enabled(){return this.focusTrap?.enabled||!1}set enabled(e){this.focusTrap&&(this.focusTrap.enabled=e)}autoCapture=!1;constructor(){f(oe).isBrowser&&(this.focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement,!0))}ngOnDestroy(){this.focusTrap?.destroy(),this._previouslyFocusedElement&&(this._previouslyFocusedElement.focus(),this._previouslyFocusedElement=null)}ngAfterContentInit(){this.focusTrap?.attachAnchors(),this.autoCapture&&this._captureFocus()}ngDoCheck(){this.focusTrap&&!this.focusTrap.hasAttached()&&this.focusTrap.attachAnchors()}ngOnChanges(e){let r=e.autoCapture;r&&!r.firstChange&&this.autoCapture&&this.focusTrap?.hasAttached()&&this._captureFocus()}_captureFocus(){this._previouslyFocusedElement=fi(),this.focusTrap?.focusInitialElementWhenReady()}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","cdkTrapFocus",""]],inputs:{enabled:[2,"cdkTrapFocus","enabled",ie],autoCapture:[2,"cdkTrapFocusAutoCapture","autoCapture",ie]},exportAs:["cdkTrapFocus"],features:[Le]})}return t})();function il(t,n=0){return Qy(t)?Number(t):arguments.length===2?n:0}function Qy(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function bn(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var Xy=new Map,Ke=class t{_appId=f(ln);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let r=Xy.get(n);return r===void 0?r=0:r++,Xy.set(n,r),`${n}${e?t._infix+"-":""}${r}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})};var eb=" ";function Sx(t,n,e){let r=al(t,n);e=e.trim(),!r.some(i=>i.trim()===e)&&(r.push(e),t.setAttribute(n,r.join(eb)))}function xx(t,n,e){let r=al(t,n);e=e.trim();let i=r.filter(o=>o!==e);i.length?t.setAttribute(n,i.join(eb)):t.removeAttribute(n)}function al(t,n){return t.getAttribute(n)?.match(/\S+/g)??[]}var tb="cdk-describedby-message",ol="cdk-describedby-host",af=0,nb=(()=>{class t{_platform=f(oe);_document=f(P);_messageRegistry=new Map;_messagesContainer=null;_id=`${af++}`;constructor(){f(ke).load(yn),this._id=f(ln)+"-"+af++}describe(e,r,i){if(!this._canBeDescribed(e,r))return;let o=of(r,i);typeof r!="string"?(Jy(r,this._id),this._messageRegistry.set(o,{messageElement:r,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(r,i),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,r,i){if(!r||!this._isElementNode(e))return;let o=of(r,i);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof r=="string"){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${ol}="${this._id}"]`);for(let r=0;r<e.length;r++)this._removeCdkDescribedByReferenceIds(e[r]),e[r].removeAttribute(ol);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,r){let i=this._document.createElement("div");Jy(i,this._id),i.textContent=e,r&&i.setAttribute("role",r),this._createMessagesContainer(),this._messagesContainer.appendChild(i),this._messageRegistry.set(of(e,r),{messageElement:i,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",r=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<r.length;o++)r[o].remove();let i=this._document.createElement("div");i.style.visibility="hidden",i.classList.add(e),i.classList.add("cdk-visually-hidden"),this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._messagesContainer=i}_removeCdkDescribedByReferenceIds(e){let r=al(e,"aria-describedby").filter(i=>i.indexOf(tb)!=0);e.setAttribute("aria-describedby",r.join(" "))}_addMessageReference(e,r){let i=this._messageRegistry.get(r);Sx(e,"aria-describedby",i.messageElement.id),e.setAttribute(ol,this._id),i.referenceCount++}_removeMessageReference(e,r){let i=this._messageRegistry.get(r);i.referenceCount--,xx(e,"aria-describedby",i.messageElement.id),e.removeAttribute(ol)}_isElementDescribedByMessage(e,r){let i=al(e,"aria-describedby"),o=this._messageRegistry.get(r),a=o&&o.messageElement.id;return!!a&&i.indexOf(a)!=-1}_canBeDescribed(e,r){if(!this._isElementNode(e))return!1;if(r&&typeof r=="object")return!0;let i=r==null?"":`${r}`.trim(),o=e.getAttribute("aria-label");return i?!o||o.trim()!==i:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function of(t,n){return typeof t=="string"?`${n||""}/${t}`:t}function Jy(t,n){t.id||(t.id=`${tb}-${n}-${af++}`)}var Cr;function rb(){if(Cr==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Cr=!1,Cr;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Cr=!0;else{let t=Element.prototype.scrollTo;t?Cr=!/\{\s*\[native code\]\s*\}/.test(t.toString()):Cr=!1}}return Cr}function sf(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var mi,ib=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function lf(){if(mi)return mi;if(typeof document!="object"||!document)return mi=new Set(ib),mi;let t=document.createElement("input");return mi=new Set(ib.filter(n=>(t.setAttribute("type",n),t.type===n))),mi}function Re(t){return t==null?"":typeof t=="string"?t:`${t}px`}function _n(t){return t!=null&&`${t}`!="false"}function ob(t,n=/\s+/){let e=[];if(t!=null){let r=Array.isArray(t)?t:`${t}`.split(n);for(let i of r){let o=`${i}`.trim();o&&e.push(o)}}return e}var Nt=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(Nt||{}),df=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Nt.HIDDEN;constructor(n,e,r,i=!1){this._renderer=n,this.element=e,this.config=r,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},ab=pi({passive:!0,capture:!0}),cf=class{_events=new Map;addHandler(n,e,r,i){let o=this._events.get(e);if(o){let a=o.get(r);a?a.add(i):o.set(r,new Set([i]))}else this._events.set(e,new Map([[r,new Set([i])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,ab)})}removeHandler(n,e,r){let i=this._events.get(n);if(!i)return;let o=i.get(e);o&&(o.delete(r),o.size===0&&i.delete(e),i.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,ab)))}_delegateEventHandler=n=>{let e=ut(n);e&&this._events.get(n.type)?.forEach((r,i)=>{(i===e||i.contains(e))&&r.forEach(o=>o.handleEvent(n))})}},Ao={enterDuration:225,exitDuration:150},Ix=800,sb=pi({passive:!0,capture:!0}),lb=["mousedown","touchstart"],db=["mouseup","mouseleave","touchend","touchcancel"],Mx=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return t})(),To=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new cf;constructor(n,e,r,i,o){this._target=n,this._ngZone=e,this._platform=i,i.isBrowser&&(this._containerElement=bt(r)),o&&o.get(ke).load(Mx)}fadeInRipple(n,e,r={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=C(C({},Ao),r.animation);r.centered&&(n=i.left+i.width/2,e=i.top+i.height/2);let a=r.radius||Nx(n,e,i),s=n-i.left,l=e-i.top,d=o.enterDuration,c=document.createElement("div");c.classList.add("mat-ripple-element"),c.style.left=`${s-a}px`,c.style.top=`${l-a}px`,c.style.height=`${a*2}px`,c.style.width=`${a*2}px`,r.color!=null&&(c.style.backgroundColor=r.color),c.style.transitionDuration=`${d}ms`,this._containerElement.appendChild(c);let u=window.getComputedStyle(c),m=u.transitionProperty,p=u.transitionDuration,h=m==="none"||p==="0s"||p==="0s, 0s"||i.width===0&&i.height===0,_=new df(this,c,r,h);c.style.transform="scale3d(1, 1, 1)",_.state=Nt.FADING_IN,r.persistent||(this._mostRecentTransientRipple=_);let I=null;return!h&&(d||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let V=()=>{I&&(I.fallbackTimer=null),clearTimeout(Dn),this._finishRippleTransition(_)},Z=()=>this._destroyRipple(_),Dn=setTimeout(Z,d+100);c.addEventListener("transitionend",V),c.addEventListener("transitioncancel",Z),I={onTransitionEnd:V,onTransitionCancel:Z,fallbackTimer:Dn}}),this._activeRipples.set(_,I),(h||!d)&&this._finishRippleTransition(_),_}fadeOutRipple(n){if(n.state===Nt.FADING_OUT||n.state===Nt.HIDDEN)return;let e=n.element,r=C(C({},Ao),n.config.animation);e.style.transitionDuration=`${r.exitDuration}ms`,e.style.opacity="0",n.state=Nt.FADING_OUT,(n._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=bt(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,lb.forEach(r=>{t._eventManager.addHandler(this._ngZone,r,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{db.forEach(e=>{this._triggerElement.addEventListener(e,this,sb)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===Nt.FADING_IN?this._startFadeOutTransition(n):n.state===Nt.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:r}=n.config;n.state=Nt.VISIBLE,!r&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=Nt.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=xo(n),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Ix;!this._target.rippleDisabled&&!e&&!r&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Io(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let r=0;r<e.length;r++)this.fadeInRipple(e[r].clientX,e[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===Nt.VISIBLE||n.config.terminateOnPointerUp&&n.state===Nt.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(lb.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(db.forEach(e=>n.removeEventListener(e,this,sb)),this._pointerUpEventsRegistered=!1))}};function Nx(t,n,e){let r=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),i=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(r*r+i*i)}var uf=new b("mat-ripple-global-options"),cb=(()=>{class t{_elementRef=f(k);_animationsDisabled=tt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=f(x),r=f(oe),i=f(uf,{optional:!0}),o=f(j);this._globalOptions=i||{},this._rippleRenderer=new To(this,e,this._elementRef,r,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:C(C(C({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,r=0,i){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,r,C(C({},this.rippleConfig),i)):this._rippleRenderer.fadeInRipple(0,0,C(C({},this.rippleConfig),e))}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(r,i){r&2&&q("mat-ripple-unbounded",i.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var hi=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(r,i){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return t})();var Ax=new b("cdk-dir-doc",{providedIn:"root",factory:()=>f(P)}),Tx=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function ub(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?Tx.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var At=(()=>{class t{get value(){return this.valueSignal()}valueSignal=F("ltr");change=new E;constructor(){let e=f(Ax,{optional:!0});if(e){let r=e.body?e.body.dir:null,i=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(ub(r||i||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var Vt=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({})}return t})();var kx={capture:!0},Rx=["focus","mousedown","mouseenter","touchstart"],ff="mat-ripple-loader-uninitialized",pf="mat-ripple-loader-class-name",fb="mat-ripple-loader-centered",sl="mat-ripple-loader-disabled",pb=(()=>{class t{_document=f(P);_animationsDisabled=tt();_globalRippleOptions=f(uf,{optional:!0});_platform=f(oe);_ngZone=f(x);_injector=f(j);_eventCleanups;_hosts=new Map;constructor(){let e=f(Oe).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Rx.map(r=>e.listen(this._document,r,this._onInteraction,kx)))}ngOnDestroy(){let e=this._hosts.keys();for(let r of e)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(e,r){e.setAttribute(ff,this._globalRippleOptions?.namespace??""),(r.className||!e.hasAttribute(pf))&&e.setAttribute(pf,r.className||""),r.centered&&e.setAttribute(fb,""),r.disabled&&e.setAttribute(sl,"")}setDisabled(e,r){let i=this._hosts.get(e);if(i){let o=r||this._isGloballyDisabled();i.target.rippleDisabled=o,!o&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(e))}else r?e.setAttribute(sl,""):e.removeAttribute(sl)}_onInteraction=e=>{let r=ut(e);if(r instanceof HTMLElement){let i=r.closest(`[${ff}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let r=this._document.createElement("span");r.classList.add("mat-ripple",e.getAttribute(pf)),e.append(r);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??Ao.enterDuration,a=this._animationsDisabled?0:i?.animation?.exitDuration??Ao.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||e.hasAttribute(sl),rippleConfig:{centered:e.hasAttribute(fb),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new To(s,this._ngZone,r,this._platform,this._injector),d=!s.rippleDisabled;d&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:d}),e.removeAttribute(ff)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(e){let r=this._hosts.get(e);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var ll=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,r,i,o){this._defaultMatcher=n,this._parentFormGroup=r,this._parentForm=i,this._stateChanges=o,e?$t(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,r=this.ngControl?this.ngControl.control:null;return n?.isErrorState(r,e)??!1}};var mb=(()=>{class t{labelPosition="after";static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){return G({type:t,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(i,o){i&2&&q("mdc-form-field--align-end",o.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(i,o){i&1&&(et(),fe(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return t})();var Ox=/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|(?:(?:\+|-)\d{2}:\d{2}))?)?$/,Fx=/^(\d?\d)[:.](\d?\d)(?:[:.](\d?\d))?\s*(AM|PM)?$/i;function mf(t,n){let e=Array(t);for(let r=0;r<t;r++)e[r]=n(r);return e}var gf=(()=>{class t extends ze{_matDateLocale=f(Ku,{optional:!0});constructor(){super();let e=f(Ku,{optional:!0});e!==void 0&&(this._matDateLocale=e),super.setLocale(this._matDateLocale)}getYear(e){return e.getFullYear()}getMonth(e){return e.getMonth()}getDate(e){return e.getDate()}getDayOfWeek(e){return e.getDay()}getMonthNames(e){let r=new Intl.DateTimeFormat(this.locale,{month:e,timeZone:"utc"});return mf(12,i=>this._format(r,new Date(2017,i,1)))}getDateNames(){let e=new Intl.DateTimeFormat(this.locale,{day:"numeric",timeZone:"utc"});return mf(31,r=>this._format(e,new Date(2017,0,r+1)))}getDayOfWeekNames(e){let r=new Intl.DateTimeFormat(this.locale,{weekday:e,timeZone:"utc"});return mf(7,i=>this._format(r,new Date(2017,0,i+1)))}getYearName(e){let r=new Intl.DateTimeFormat(this.locale,{year:"numeric",timeZone:"utc"});return this._format(r,e)}getFirstDayOfWeek(){if(typeof Intl<"u"&&Intl.Locale){let e=new Intl.Locale(this.locale),r=(e.getWeekInfo?.()||e.weekInfo)?.firstDay??0;return r===7?0:r}return 0}getNumDaysInMonth(e){return this.getDate(this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+1,0))}clone(e){return new Date(e.getTime())}createDate(e,r,i){let o=this._createDateWithOverflow(e,r,i);return o.getMonth()!=r,o}today(){return new Date}parse(e,r){return typeof e=="number"?new Date(e):e?new Date(Date.parse(e)):null}format(e,r){if(!this.isValid(e))throw Error("NativeDateAdapter: Cannot format invalid date.");let i=new Intl.DateTimeFormat(this.locale,W(C({},r),{timeZone:"utc"}));return this._format(i,e)}addCalendarYears(e,r){return this.addCalendarMonths(e,r*12)}addCalendarMonths(e,r){let i=this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+r,this.getDate(e));return this.getMonth(i)!=((this.getMonth(e)+r)%12+12)%12&&(i=this._createDateWithOverflow(this.getYear(i),this.getMonth(i),0)),i}addCalendarDays(e,r){return this._createDateWithOverflow(this.getYear(e),this.getMonth(e),this.getDate(e)+r)}toIso8601(e){return[e.getUTCFullYear(),this._2digit(e.getUTCMonth()+1),this._2digit(e.getUTCDate())].join("-")}deserialize(e){if(typeof e=="string"){if(!e)return null;if(Ox.test(e)){let r=new Date(e);if(this.isValid(r))return r}}return super.deserialize(e)}isDateInstance(e){return e instanceof Date}isValid(e){return!isNaN(e.getTime())}invalid(){return new Date(NaN)}setTime(e,r,i,o){let a=this.clone(e);return a.setHours(r,i,o,0),a}getHours(e){return e.getHours()}getMinutes(e){return e.getMinutes()}getSeconds(e){return e.getSeconds()}parseTime(e,r){if(typeof e!="string")return e instanceof Date?new Date(e.getTime()):null;let i=e.trim();if(i.length===0)return null;let o=this._parseTimeString(i);if(o===null){let a=i.replace(/[^0-9:(AM|PM)]/gi,"").trim();a.length>0&&(o=this._parseTimeString(a))}return o||this.invalid()}addSeconds(e,r){return new Date(e.getTime()+r*1e3)}_createDateWithOverflow(e,r,i){let o=new Date;return o.setFullYear(e,r,i),o.setHours(0,0,0,0),o}_2digit(e){return("00"+e).slice(-2)}_format(e,r){let i=new Date;return i.setUTCFullYear(r.getFullYear(),r.getMonth(),r.getDate()),i.setUTCHours(r.getHours(),r.getMinutes(),r.getSeconds(),r.getMilliseconds()),e.format(i)}_parseTimeString(e){let r=e.toUpperCase().match(Fx);if(r){let i=parseInt(r[1]),o=parseInt(r[2]),a=r[3]==null?void 0:parseInt(r[3]),s=r[4];if(s&&i>12)return null;if(i===12?i=s==="AM"?0:i:s==="PM"&&(i+=12),hf(i,0,23)&&hf(o,0,59)&&(a==null||hf(a,0,59)))return this.setTime(this.today(),i,o,a||0)}return null}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac,autoProvided:!1})}return t})();function hf(t,n,e){return!isNaN(t)&&t>=n&&t<=e}var Px={parse:{dateInput:null,timeInput:null},display:{dateInput:{year:"numeric",month:"numeric",day:"numeric"},timeInput:{hour:"numeric",minute:"numeric"},monthYearLabel:{year:"numeric",month:"short"},dateA11yLabel:{year:"numeric",month:"long",day:"numeric"},monthYearA11yLabel:{year:"numeric",month:"long"},timeOptionLabel:{hour:"numeric",minute:"numeric"}}};function hb(t=Px){return[{provide:ze,useClass:gf},{provide:Bn,useValue:t}]}var Lx={parse:{dateInput:null},display:{dateInput:{year:"numeric",month:"long",day:"numeric"},monthYearLabel:{year:"numeric",month:"short"},dateA11yLabel:{year:"numeric",month:"long",day:"numeric"},monthYearA11yLabel:{year:"numeric",month:"long"}}},yf=class t extends gf{parse(n,e){let r=typeof n=="string"?/^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/.exec(n):null;if(r){let[i,o,a]=[Number(r[1]),Number(r[2]),Number(r[3])],s=new Date(i,o-1,a);return s.setFullYear(i),s.getMonth()===o-1&&s.getDate()===a?s:this.invalid()}return super.parse(n,e)}static \u0275fac=(()=>{let n;return function(r){return(n||(n=dt(t)))(r||t)}})();static \u0275prov=le({token:t,factory:t.\u0275fac})},gb={providers:[pc(),hb(Lx),{provide:ze,useClass:yf}]};var Vx=20,gi=(()=>{class t{_ngZone=f(x);_platform=f(oe);_renderer=f(Oe).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new S;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let r=this.scrollContainers.get(e);r&&(r.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=Vx){return this._platform.isBrowser?new X(r=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let i=e>0?this._scrolled.pipe(Ta(e)).subscribe(r):this._scrolled.subscribe(r);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Xt()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,r)=>this.deregister(r)),this._scrolled.complete()}ancestorScrolled(e,r){let i=this.getAncestorScrollContainers(e);return this.scrolled(r).pipe(pt(o=>!o||i.indexOf(o)>-1))}getAncestorScrollContainers(e){let r=[];return this.scrollContainers.forEach((i,o)=>{this._targetContainsElement(o,e)&&r.push(o)}),r}_targetContainsElement(e,r){let i=bt(r),o=e.getElementRef().nativeElement;do if(i==o)return!0;while(i=i.parentElement);return!1}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var Bx=20,yi=(()=>{class t{_platform=f(oe);_listeners;_viewportSize=null;_change=new S;_document=f(P);constructor(){let e=f(x),r=f(Oe).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=o=>this._change.next(o);this._listeners=[r.listen("window","resize",i),r.listen("window","orientationchange",i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:r,height:i}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+i,right:e.left+r,height:i,width:r}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,r=this._getWindow(),i=e.documentElement,o=i.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||r.scrollY||i.scrollTop||0,s=-o.left||e.body?.scrollLeft||r.scrollX||i.scrollLeft||0;return{top:a,left:s}}change(e=Bx){return e>0?this._change.pipe(Ta(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var bi=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},vn=class extends bi{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,r,i,o,a){super(),this.component=n,this.viewContainerRef=e,this.injector=r,this.projectableNodes=i,this.bindings=o||null,this.directives=a||null}},_i=class extends bi{templateRef;viewContainerRef;context;injector;constructor(n,e,r,i){super(),this.templateRef=n,this.viewContainerRef=e,this.context=r,this.injector=i}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},dl=class extends bi{element;constructor(n){super(),this.element=n instanceof k?n.nativeElement:n}},ko=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof vn)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof _i)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof dl)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Ro=class extends ko{outletElement;_appRef;_defaultInjector;constructor(n,e,r){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=r}attachComponentPortal(n){let e;if(n.viewContainerRef){let r=n.injector||n.viewContainerRef.injector,i=r.get(fn,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:r,ngModuleRef:i,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let r=this._appRef,i=n.injector||this._defaultInjector||j.NULL,o=i.get($e,r.injector);e=Ws(n.component,{elementInjector:i,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),r.attachView(e.hostView),this.setDisposeFn(()=>{r.viewCount>0&&r.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,r=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return r.rootNodes.forEach(i=>this.outletElement.appendChild(i)),r.detectChanges(),this.setDisposeFn(()=>{let i=e.indexOf(r);i!==-1&&e.remove(i)}),this._attachedPortal=n,r}attachDomPortal=n=>{let e=n.element;e.parentNode;let r=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(r,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(e,r)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var cl=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({})}return t})(),bf=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({imports:[Vt,cl,Vt,cl]})}return t})();var yb=rb();function yl(t){return new ul(t.get(yi),t.get(P))}var ul=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,e){this._viewportRuler=n,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=Re(-this._previousScrollPosition.left),n.style.top=Re(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,r=n.style,i=e.style,o=r.scrollBehavior||"",a=i.scrollBehavior||"";this._isEnabled=!1,r.left=this._previousHTMLStyles.left,r.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),yb&&(r.scrollBehavior=i.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),yb&&(r.scrollBehavior=o,i.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,r=this._viewportRuler.getViewportSize();return e.scrollHeight>r.height||e.scrollWidth>r.width}};function Eb(t,n){return new fl(t.get(gi),t.get(x),t.get(yi),n)}var fl=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,r,i){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=r,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(pt(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var Oo=class{enable(){}disable(){}attach(){}};function vf(t,n){return n.some(e=>{let r=t.bottom<e.top,i=t.top>e.bottom,o=t.right<e.left,a=t.left>e.right;return r||i||o||a})}function bb(t,n){return n.some(e=>{let r=t.top<e.top,i=t.bottom>e.bottom,o=t.left<e.left,a=t.right>e.right;return r||i||o||a})}function Ci(t,n){return new pl(t.get(gi),t.get(yi),t.get(x),n)}var pl=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,r,i){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=r,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:r,height:i}=this._viewportRuler.getViewportSize();vf(e,[{width:r,height:i,bottom:i,right:r,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},Sb=(()=>{class t{_injector=f(j);noop=()=>new Oo;close=e=>Eb(this._injector,e);block=()=>yl(this._injector);reposition=e=>Ci(this._injector,e);static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),vi=class{positionStrategy;scrollStrategy=new Oo;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let r of e)n[r]!==void 0&&(this[r]=n[r])}}};var ml=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e}};var xb=(()=>{class t{_attachedOverlays=[];_document=f(P);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let r=this._attachedOverlays.indexOf(e);r>-1&&this._attachedOverlays.splice(r,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,r,i){return i.observers.length<1?!1:e.eventPredicate?e.eventPredicate(r):!0}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),Ib=(()=>{class t extends xb{_ngZone=f(x);_renderer=f(Oe).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let r=this._attachedOverlays;for(let i=r.length-1;i>-1;i--){let o=r[i];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),Mb=(()=>{class t extends xb{_platform=f(oe);_ngZone=f(x);_renderer=f(Oe).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let r=this._document.body,i={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(r,"pointerdown",this._pointerDownListener,i),o.listen(r,"click",this._clickListener,i),o.listen(r,"auxclick",this._clickListener,i),o.listen(r,"contextmenu",this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=r.style.cursor,r.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=ut(e)};_clickListener=e=>{let r=ut(e),i=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:r;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if(_b(s.overlayElement,r)||_b(s.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function _b(t,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,r=n;for(;r;){if(r===t)return!0;r=e&&r instanceof ShadowRoot?r.host:r.parentNode}return!1}var Nb=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return t})(),Ab=(()=>{class t{_platform=f(oe);_containerElement;_document=f(P);_styleLoader=f(ke);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||sf()){let i=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<i.length;o++)i[o].remove()}let r=this._document.createElement("div");r.classList.add(e),sf()?r.setAttribute("platform","test"):this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._containerElement=r}_loadStyles(){this._styleLoader.load(Nb)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),Df=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,r,i){this._renderer=e,this._ngZone=r,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",i)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Cf(t){return t&&t.nodeType===1}var _f=F([]),hl=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new S;_attachments=new S;_detachments=new S;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new S;_outsidePointerEvents=new S;_afterNextRenderRef;constructor(n,e,r,i,o,a,s,l,d,c=!1,u,m){this._portalOutlet=n,this._host=e,this._pane=r,this._config=i,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=d,this._animationsDisabled=c,this._injector=u,this._renderer=m,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),we(()=>{_f.update(r=>r.includes(this)?r:[...r,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Je(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let r=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>r.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),we(()=>{_f.update(e=>e.filter(r=>r!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,we(()=>{_f.update(e=>e.filter(r=>r!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=C(C({},this._config),n),this._updateElementSize()}setDirection(n){this._config=W(C({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=Re(this._config.width),n.height=Re(this._config.height),n.minWidth=Re(this._config.minWidth),n.minHeight=Re(this._config.minHeight),n.maxWidth=Re(this._config.maxWidth),n.maxHeight=Re(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Cf(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Df(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,e,r){let i=Xu(e||[]).filter(o=>!!o);i.length&&(r?n.classList.add(...i):n.classList.remove(...i))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=Je(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(e){if(n)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},vb="cdk-overlay-connected-position-bounding-box",jx=/([A-Za-z%]+)$/;function wi(t,n){return new Di(n,t.get(yi),t.get(P),t.get(oe),t.get(Ab))}var Di=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new S;_resizeSubscription=Q.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,r,i,o){this._viewportRuler=e,this._document=r,this._platform=i,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(vb),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,r=this._viewportRect,i=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(n,i,s),d=this._getOverlayPoint(l,e,s),c=this._getOverlayFit(d,e,r,s);if(c.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(c,d,r)){o.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<c.visibleArea)&&(a={overlayFit:c,overlayPoint:d,originPoint:l,position:s,overlayRect:e})}if(o.length){let s=null,l=-1;for(let d of o){let c=d.boundingBoxRect.width*d.boundingBoxRect.height*(d.position.weight||1);c>l&&(l=c,s=d)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&wr(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(vb),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof k?this._origin.nativeElement:Cf(this._origin)?this._origin:null}_getOriginPoint(n,e,r){let i;if(r.originX=="center")i=n.left+n.width/2;else{let a=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;i=r.originX=="start"?a:s}e.left<0&&(i-=e.left);let o;return r.originY=="center"?o=n.top+n.height/2:o=r.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:i,y:o}}_getOverlayPoint(n,e,r){let i;r.overlayX=="center"?i=-e.width/2:r.overlayX==="start"?i=this._isRtl()?-e.width:0:i=this._isRtl()?0:-e.width;let o;return r.overlayY=="center"?o=-e.height/2:o=r.overlayY=="top"?0:-e.height,{x:n.x+i,y:n.y+o}}_getOverlayFit(n,e,r,i){let o=Cb(e),{x:a,y:s}=n,l=this._getOffset(i,"x"),d=this._getOffset(i,"y");l&&(a+=l),d&&(s+=d);let c=0-a,u=a+o.width-r.width,m=0-s,p=s+o.height-r.height,h=this._subtractOverflows(o.width,c,u),_=this._subtractOverflows(o.height,m,p),I=h*_;return{visibleArea:I,isCompletelyWithinViewport:o.width*o.height===I,fitsInViewportVertically:_===o.height,fitsInViewportHorizontally:h==o.width}}_canFitWithFlexibleDimensions(n,e,r){if(this._hasFlexibleDimensions){let i=r.bottom-e.y,o=r.right-e.x,a=Db(this._overlayRef.getConfig().minHeight),s=Db(this._overlayRef.getConfig().minWidth),l=n.fitsInViewportVertically||a!=null&&a<=i,d=n.fitsInViewportHorizontally||s!=null&&s<=o;return l&&d}return!1}_pushOverlayOnScreen(n,e,r){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let i=Cb(e),o=this._viewportRect,a=Math.max(n.x+i.width-o.width,0),s=Math.max(n.y+i.height-o.height,0),l=Math.max(o.top-r.top-n.y,0),d=Math.max(o.left-r.left-n.x,0),c=0,u=0;return i.width<=o.width?c=d||-a:c=n.x<this._getViewportMarginStart()?o.left-r.left-n.x:0,i.height<=o.height?u=l||-s:u=n.y<this._getViewportMarginTop()?o.top-r.top-n.y:0,this._previousPushAmount={x:c,y:u},{x:n.x+c,y:n.y+u}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let r=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!Hx(this._lastScrollVisibility,r)){let i=new ml(n,r);this._positionChanges.next(i)}this._lastScrollVisibility=r}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),r,i=n.overlayY;n.overlayX==="center"?r="center":this._isRtl()?r=n.overlayX==="start"?"right":"left":r=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${r} ${i}`}_calculateBoundingBoxRect(n,e){let r=this._viewportRect,i=this._isRtl(),o,a,s;if(e.overlayY==="top")a=n.y,o=r.height-a+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=r.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=r.height-s+this._getViewportMarginTop();else{let p=Math.min(r.bottom-n.y+r.top,n.y),h=this._lastBoundingBoxSize.height;o=p*2,a=n.y-p,o>h&&!this._isInitialRender&&!this._growAfterOpen&&(a=n.y-h/2)}let l=e.overlayX==="start"&&!i||e.overlayX==="end"&&i,d=e.overlayX==="end"&&!i||e.overlayX==="start"&&i,c,u,m;if(d)m=r.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),c=n.x-this._getViewportMarginStart();else if(l)u=n.x,c=r.right-n.x-this._getViewportMarginEnd();else{let p=Math.min(r.right-n.x+r.left,n.x),h=this._lastBoundingBoxSize.width;c=p*2,u=n.x-p,c>h&&!this._isInitialRender&&!this._growAfterOpen&&(u=n.x-h/2)}return{top:a,left:u,bottom:s,right:m,width:c,height:o}}_setBoundingBoxStyles(n,e){let r=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(r.height=Math.min(r.height,this._lastBoundingBoxSize.height),r.width=Math.min(r.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left="0",i.bottom=i.right="auto",i.maxHeight=i.maxWidth="",i.width=i.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;i.width=Re(r.width),i.height=Re(r.height),i.top=Re(r.top)||"auto",i.bottom=Re(r.bottom)||"auto",i.left=Re(r.left)||"auto",i.right=Re(r.right)||"auto",e.overlayX==="center"?i.alignItems="center":i.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?i.justifyContent="center":i.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(i.maxHeight=Re(o)),a&&(i.maxWidth=Re(a))}this._lastBoundingBoxSize=r,wr(this._boundingBox.style,i)}_resetBoundingBoxStyles(){wr(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){wr(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,e){let r={},i=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(i){let c=this._viewportRuler.getViewportScrollPosition();wr(r,this._getExactOverlayY(e,n,c)),wr(r,this._getExactOverlayX(e,n,c))}else r.position="static";let s="",l=this._getOffset(e,"x"),d=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),d&&(s+=`translateY(${d}px)`),r.transform=s.trim(),a.maxHeight&&(i?r.maxHeight=Re(a.maxHeight):o&&(r.maxHeight="")),a.maxWidth&&(i?r.maxWidth=Re(a.maxWidth):o&&(r.maxWidth="")),wr(this._pane.style,r)}_getExactOverlayY(n,e,r){let i={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r)),n.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;i.bottom=`${a-(o.y+this._overlayRect.height)}px`}else i.top=Re(o.y);return i}_getExactOverlayX(n,e,r){let i={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r));let a;if(this._isRtl()?a=n.overlayX==="end"?"left":"right":a=n.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;i.right=`${s-(o.x+this._overlayRect.width)}px`}else i.left=Re(o.x);return i}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),r=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:bb(n,r),isOriginOutsideView:vf(n,r),isOverlayClipped:bb(e,r),isOverlayOutsideView:vf(e,r)}}_subtractOverflows(n,...e){return e.reduce((r,i)=>r-Math.max(i,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,r=this._viewportRuler.getViewportScrollPosition();return{top:r.top+this._getViewportMarginTop(),left:r.left+this._getViewportMarginStart(),right:r.left+n-this._getViewportMarginEnd(),bottom:r.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&Xu(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof k)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,r=n.height||0;return{top:n.y,bottom:n.y+r,left:n.x,right:n.x+e,height:r,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let r=e.getBoundingClientRect();return n&&(e.style.display=""),r}};function wr(t,n){for(let e in n)Object.hasOwn(n,e)&&(t[e]=n[e]);return t}function Db(t){if(typeof t!="number"&&t!=null){let[n,e]=t.split(jx);return!e||e==="px"?parseFloat(n):null}return t||null}function Cb(t){return{top:Math.floor(t.top),right:Math.floor(t.right),bottom:Math.floor(t.bottom),left:Math.floor(t.left),width:Math.floor(t.width),height:Math.floor(t.height)}}function Hx(t,n){return t===n?!0:t.isOriginClipped===n.isOriginClipped&&t.isOriginOutsideView===n.isOriginOutsideView&&t.isOverlayClipped===n.isOverlayClipped&&t.isOverlayOutsideView===n.isOverlayOutsideView}var wb="cdk-global-overlay-wrapper";function bl(t){return new gl}var gl=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(wb),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,r=this._overlayRef.getConfig(),{width:i,height:o,maxWidth:a,maxHeight:s}=r,l=(i==="100%"||i==="100vw")&&(!a||a==="100%"||a==="100vw"),d=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),c=this._xPosition,u=this._xOffset,m=this._overlayRef.getConfig().direction==="rtl",p="",h="",_="";l?_="flex-start":c==="center"?(_="center",m?h=u:p=u):m?c==="left"||c==="end"?(_="flex-end",p=u):(c==="right"||c==="start")&&(_="flex-start",h=u):c==="left"||c==="start"?(_="flex-start",p=u):(c==="right"||c==="end")&&(_="flex-end",h=u),n.position=this._cssPosition,n.marginLeft=l?"0":p,n.marginTop=d?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=l?"0":h,e.justifyContent=_,e.alignItems=d?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,r=e.style;e.classList.remove(wb),r.justifyContent=r.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},Tb=(()=>{class t{_injector=f(j);global(){return bl()}flexibleConnectedTo(e){return wi(this._injector,e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),kb=new b("OVERLAY_DEFAULT_CONFIG");function Ei(t,n){t.get(ke).load(Nb);let e=t.get(Ab),r=t.get(P),i=t.get(Ke),o=t.get(qt),a=t.get(At),s=t.get(ye,null,{optional:!0})||t.get(Oe).createRenderer(null,null),l=new vi(n),d=t.get(kb,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!r.body||!("showPopover"in r.body)?l.usePopover=!1:l.usePopover=n?.usePopover??d;let c=r.createElement("div"),u=r.createElement("div");c.id=i.getId("cdk-overlay-"),c.classList.add("cdk-overlay-pane"),u.appendChild(c),l.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let m=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Cf(m)?m.after(u):m?.type==="parent"?m.element.appendChild(u):e.getContainerElement().appendChild(u),new hl(new Ro(c,o,t),u,c,l,t.get(x),t.get(Ib),r,t.get(Zs),t.get(Mb),n?.disableAnimations??t.get(to,null,{optional:!0})==="NoopAnimations",t.get($e),s)}var Rb=(()=>{class t{scrollStrategies=f(Sb);_positionBuilder=f(Tb);_injector=f(j);create(e){return Ei(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var wf=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({providers:[Rb],imports:[bf,bf]})}return t})();var Ef=(()=>{class t extends ko{_moduleRef=f(fn,{optional:!0});_document=f(P);_viewContainerRef=f(gt);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new E;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let r=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,i=r.createComponent(e.component,{index:r.length,injector:e.injector||r.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return r!==this._viewContainerRef&&this._insertContent(i.hostView.rootNodes[0]),super.setDisposeFn(()=>i.destroy()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachTemplatePortal(e){e.setAttachedHost(this);let r=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachDomPortal=e=>{let r=e.element;r.parentNode;let i=this._document.createComment("dom-portal");e.setAttachedHost(this),r.parentNode.insertBefore(i,r),this._insertContent(r),this._attachedPortal=e,super.setDisposeFn(()=>i.parentNode?.replaceChild(r,i))};_insertContent(e){let r=this._viewContainerRef.element.nativeElement;r.nodeType===r.ELEMENT_NODE?r.appendChild(e):r.parentNode?.insertBefore(e,r)}static \u0275fac=(()=>{let e;return function(i){return(e||(e=dt(t)))(i||t)}})();static \u0275dir=O({type:t,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[Fe]})}return t})();var zx=new b("MAT_BUTTON_CONFIG");function Ob(t){return t==null?void 0:_o(t)}var _l=(()=>{class t{_elementRef=f(k);_ngZone=f(x);_animationsDisabled=tt();_config=f(zx,{optional:!0});_focusMonitor=f(jn);_cleanupClick;_renderer=f(ye);_rippleLoader=f(pb);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=Pu(!1,{transform:ie});constructor(){f(ke).load(hi);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",r){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(r,i){r&2&&(he("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),gn(i.color?"mat-"+i.color:""),q("mat-mdc-button-progress-indicator-shown",i.showProgress())("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",ie],disabled:[2,"disabled","disabled",ie],ariaDisabled:[2,"aria-disabled","ariaDisabled",ie],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ie],tabIndex:[2,"tabIndex","tabIndex",Ob],_tabindex:[2,"tabindex","_tabindex",Ob],showProgress:[1,"showProgress"]}})}return t})();var Fb=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Sf=(()=>{class t extends _l{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=Ux(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let r=this._elementRef.nativeElement.classList,i=this._appearance?Fb.get(this._appearance):null,o=Fb.get(e);i&&r.remove(...i),r.add(...o),this._appearance=e}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function i(o,a){o&1&&(ve(0,"div",2),fe(1,3),Ce())}return G({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[Fe],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(et(e),ct(0,"span",0),fe(1),ve(2,"span",1),fe(3,1),Ce(),fe(4,2),ae(5,i,2,0,"div",2),ct(6,"span",3)(7,"span",4)),a&2&&(q("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),y(5),se(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();function Ux(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var xf=(()=>{class t extends _l{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["*",[["","progressIndicator",""]]],r=["*","[progressIndicator]"];function i(o,a){o&1&&(ve(0,"div",1),fe(1,1),Ce())}return G({type:t,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[Fe],ngContentSelectors:r,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(et(e),ct(0,"span",0),fe(1),ae(2,i,2,0,"div",1),ct(3,"span",2)(4,"span",3)),a&2&&(y(2),se(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();var $x=20;var Gx=new b("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let t=f(j);return()=>Ci(t,{scrollThrottle:$x})}}),Wx=new b("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var Pb="tooltip-panel",qx={passive:!0},Yx=8,Zx=8,Kx=24,Qx=200,Lb=(()=>{class t{_elementRef=f(k);_ngZone=f(x);_platform=f(oe);_ariaDescriber=f(nb);_focusMonitor=f(jn);_dir=f(At);_injector=f(j);_viewContainerRef=f(gt);_mediaMatcher=f(So);_document=f(P);_renderer=f(ye);_animationsDisabled=tt();_defaultOptions=f(Wx,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=Xx;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=_n(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let r=_n(e);this._disabled!==r&&(this._disabled=r,r?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=il(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=il(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let r=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(r)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new S;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Yx}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(Qe(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(r=>r()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,r){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let i=this._createOverlay(r);this._detach(),this._portal=this._portal||new vn(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=i.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(Qe(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let r=this._tooltipInstance;r&&(r.isVisible()?r.hide(e):(r._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&a._origin instanceof k)return this._overlayRef;this._detach()}let r=this._injector.get(gi).getAncestorScrollContainers(this._elementRef),i=`${this._cssClassPrefix}-${Pb}`,o=wi(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(r).withPopoverLocation("global");return o.positionChanges.pipe(Qe(this._destroyed)).subscribe(a=>{this._updateCurrentPositionClass(a.connectionPair),this._tooltipInstance&&a.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Ei(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,i]:i,scrollStrategy:this._injector.get(Gx)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(Qe(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(Qe(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(Qe(this._destroyed)).subscribe(a=>{a.preventDefault(),a.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(Qe(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let r=e.getConfig().positionStrategy,i=this._getOrigin(),o=this._getOverlayPosition();r.withPositions([this._addOffset(C(C({},i.main),o.main)),this._addOffset(C(C({},i.fallback),o.fallback))])}_addOffset(e){let r=Zx,i=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-r:e.originY==="bottom"?e.offsetY=r:e.originX==="start"?e.offsetX=i?-r:r:e.originX==="end"&&(e.offsetX=i?r:-r),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",r=this.position,i;r=="above"||r=="below"?i={originX:"center",originY:r=="above"?"top":"bottom"}:r=="before"||r=="left"&&e||r=="right"&&!e?i={originX:"start",originY:"center"}:(r=="after"||r=="right"&&e||r=="left"&&!e)&&(i={originX:"end",originY:"center"});let{x:o,y:a}=this._invertPosition(i.originX,i.originY);return{main:i,fallback:{originX:o,originY:a}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",r=this.position,i;r=="above"?i={overlayX:"center",overlayY:"bottom"}:r=="below"?i={overlayX:"center",overlayY:"top"}:r=="before"||r=="left"&&e||r=="right"&&!e?i={overlayX:"end",overlayY:"center"}:(r=="after"||r=="right"&&e||r=="left"&&!e)&&(i={overlayX:"start",overlayY:"center"});let{x:o,y:a}=this._invertPosition(i.overlayX,i.overlayY);return{main:i,fallback:{overlayX:o,overlayY:a}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Je(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,r){return this.position==="above"||this.position==="below"?r==="top"?r="bottom":r==="bottom"&&(r="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:r}}_updateCurrentPositionClass(e){let{overlayY:r,originX:i,originY:o}=e,a;if(r==="center"?this._dir&&this._dir.value==="rtl"?a=i==="end"?"left":"right":a=i==="start"?"left":"right":a=r==="bottom"&&o==="top"?"above":"below",a!==this._currentPosition){let s=this._overlayRef;if(s){let l=`${this._cssClassPrefix}-${Pb}-`;s.removePanelClass(l+this._currentPosition),s.addPanelClass(l+a)}this._currentPosition=a}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let r=e.targetTouches?.[0],i=r?{x:r.clientX,y:r.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,i)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let r;e.x!==void 0&&e.y!==void 0&&(r=e),this.show(void 0,r)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let r=e.relatedTarget;(!r||!this._overlayRef?.overlayElement.contains(r))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let r=this._document.elementFromPoint(e.clientX,e.clientY),i=this._elementRef.nativeElement;r!==i&&!i.contains(r)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,r){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,r,qx))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let r=this._elementRef.nativeElement,i=r.style;(e==="on"||r.nodeName!=="INPUT"&&r.nodeName!=="TEXTAREA")&&(i.userSelect=i.msUserSelect=i.webkitUserSelect=i.MozUserSelect="none"),(e==="on"||!r.draggable)&&(i.webkitUserDrag="none"),i.touchAction="none",i.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||Je({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!bn(e):!0;static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(r,i){r&2&&q("mat-mdc-tooltip-disabled",i.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return t})(),Xx=(()=>{class t{_changeDetectorRef=f(Te);_elementRef=f(k);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=tt();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new S;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Kx&&e.width>=Qx}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let r=this._tooltip.nativeElement,i=this._showAnimation,o=this._hideAnimation;if(r.classList.remove(e?o:i),r.classList.add(e?i:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let a=getComputedStyle(r);(a.getPropertyValue("animation-duration")==="0s"||a.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(r.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["tooltip"];return G({type:t,selectors:[["mat-tooltip-component"]],viewQuery:function(i,o){if(i&1&&Ye(e,7),i&2){let a;te(a=ne())&&(o._tooltip=a.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(i,o){i&1&&ee("mouseleave",function(s){return o._handleMouseLeave(s)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(i,o){i&1&&(ve(0,"div",1,0),ai("animationend",function(s){return o._handleAnimationEnd(s)}),ve(2,"div",2),Y(3),Ce()()),i&2&&(gn(o.tooltipClass),q("mdc-tooltip--multiline",o._isMultiline),y(3),st(o.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return t})();var $b=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,r){this._renderer=e,this._elementRef=r}setProperty(e,r){this._renderer.setProperty(this._elementRef.nativeElement,e,r)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(r){return new(r||t)(He(ye),He(k))};static \u0275dir=O({type:t})}return t})(),Jx=(()=>{class t extends $b{static \u0275fac=(()=>{let e;return function(i){return(e||(e=dt(t)))(i||t)}})();static \u0275dir=O({type:t,features:[Fe]})}return t})(),zo=new b("");var e0={provide:zo,useExisting:it(()=>Gb),multi:!0};function t0(){let t=Lt()?Lt().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var n0=new b(""),Gb=(()=>{class t extends $b{_compositionMode;_composing=!1;constructor(e,r,i){super(e,r),this._compositionMode=i,this._compositionMode==null&&(this._compositionMode=!t0())}writeValue(e){let r=e??"";this.setProperty("value",r)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(r){return new(r||t)(He(ye),He(k),He(n0,8))};static \u0275dir=O({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(r,i){r&1&&ee("input",function(a){return i._handleInput(a.target.value)})("blur",function(){return i.onTouched()})("compositionstart",function(){return i._compositionStart()})("compositionend",function(a){return i._compositionEnd(a.target.value)})},standalone:!1,features:[Pe([e0]),Fe]})}return t})();function Nf(t){return t==null||Af(t)===0}function Af(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var Uo=new b(""),Wb=new b(""),r0=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Er=class{static min(n){return i0(n)}static max(n){return o0(n)}static required(n){return qb(n)}static requiredTrue(n){return a0(n)}static email(n){return s0(n)}static minLength(n){return l0(n)}static maxLength(n){return d0(n)}static pattern(n){return c0(n)}static nullValidator(n){return Cl()}static compose(n){return Jb(n)}static composeAsync(n){return e_(n)}};function i0(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function o0(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function qb(t){return Nf(t.value)?{required:!0}:null}function a0(t){return t.value===!0?null:{required:!0}}function s0(t){return Nf(t.value)||r0.test(t.value)?null:{email:!0}}function l0(t){return n=>{let e=n.value?.length??Af(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function d0(t){return n=>{let e=n.value?.length??Af(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function c0(t){if(!t)return Cl;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),r=>{if(Nf(r.value))return null;let i=r.value;return n.test(i)?null:{pattern:{requiredPattern:e,actualValue:i}}}}function Cl(t){return null}function Yb(t){return t!=null}function Zb(t){return vr(t)?Qt(t):t}function Kb(t){let n={};return t.forEach(e=>{n=e!=null?C(C({},n),e):n}),Object.keys(n).length===0?null:n}function Qb(t,n){return n.map(e=>e(t))}function u0(t){return!t.validate}function Xb(t){return t.map(n=>u0(n)?n:e=>n.validate(e))}function Jb(t){if(!t)return null;let n=t.filter(Yb);return n.length==0?null:function(e){return Kb(Qb(e,n))}}function Tf(t){return t!=null?Jb(Xb(t)):null}function e_(t){if(!t)return null;let n=t.filter(Yb);return n.length==0?null:function(e){let r=Qb(e,n).map(Zb);return fd(r).pipe(ft(Kb))}}function kf(t){return t!=null?e_(Xb(t)):null}function Vb(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function t_(t){return t._rawValidators}function n_(t){return t._rawAsyncValidators}function If(t){return t?Array.isArray(t)?t:[t]:[]}function wl(t,n){return Array.isArray(t)?t.includes(n):t===n}function Bb(t,n){let e=If(n);return If(t).forEach(i=>{wl(e,i)||e.push(i)}),e}function jb(t,n){return If(n).filter(e=>!wl(t,e))}var El=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Tf(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=kf(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Sr=class extends El{name;get formDirective(){return null}get path(){return null}};var Fo="VALID",Dl="INVALID",Si="PENDING",Po="DISABLED",Hn=class{},Sl=class extends Hn{value;source;constructor(n,e){super(),this.value=n,this.source=e}},Vo=class extends Hn{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},Bo=class extends Hn{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},xi=class extends Hn{status;source;constructor(n,e){super(),this.status=n,this.source=e}},xl=class extends Hn{source;constructor(n){super(),this.source=n}},jo=class extends Hn{source;constructor(n){super(),this.source=n}};function r_(t){return(Tl(t)?t.validators:t)||null}function f0(t){return Array.isArray(t)?Tf(t):t||null}function i_(t,n){return(Tl(n)?n.asyncValidators:t)||null}function p0(t){return Array.isArray(t)?kf(t):t||null}function Tl(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function m0(t,n,e){let r=t.controls;if(!(n?Object.keys(r):r).length)throw new A(1e3,"");if(!o_(r,e))throw new A(1001,"")}function h0(t,n,e){t._forEachChild((r,i)=>{if(e[i]===void 0)throw new A(-1002,"")})}var g0=Symbol();var Il=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=F(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this[g0]=!0,this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return we(this.statusReactive)}set status(n){we(()=>this.statusReactive.set(n))}_status=Ze(()=>this.statusReactive());statusReactive=F(void 0);get valid(){return this.status===Fo}get invalid(){return this.status===Dl}get pending(){return this.status===Si}get disabled(){return this.status===Po}get enabled(){return this.status!==Po}get errors(){return we(this.errorsReactive)}set errors(n){we(()=>this.errorsReactive.set(n))}_errors=Ze(()=>this.errorsReactive());errorsReactive=F(null);get pristine(){return we(this.pristineReactive)}set pristine(n){we(()=>this.pristineReactive.set(n))}_pristine=Ze(()=>this.pristineReactive());pristineReactive=F(!0);get dirty(){return!this.pristine}get touched(){return we(this.touchedReactive)}set touched(n){we(()=>this.touchedReactive.set(n))}_touched=Ze(()=>this.touchedReactive());touchedReactive=F(!1);get untouched(){return!this.touched}_events=new S;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(Bb(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(Bb(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(jb(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(jb(n,this._rawAsyncValidators))}hasValidator(n){return wl(this._rawValidators,n)}hasAsyncValidator(n){return wl(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(W(C({},n),{sourceControl:r})),e&&n.emitEvent!==!1&&this._events.next(new Bo(!0,r))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=n.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:r})}),n.onlySelf||this._parent?._updateTouched(n,r),e&&n.emitEvent!==!1&&this._events.next(new Bo(!1,r))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(W(C({},n),{sourceControl:r})),e&&n.emitEvent!==!1&&this._events.next(new Vo(!1,r))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=n.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,r),e&&n.emitEvent!==!1&&this._events.next(new Vo(!0,r))}markAsPending(n={}){this.status=Si;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new xi(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(W(C({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Po,this.errors=null,this._forEachChild(i=>{i.disable(W(C({},n),{onlySelf:!0}))}),this._updateValue();let r=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Sl(this.value,r)),this._events.next(new xi(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(W(C({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Fo,this._forEachChild(r=>{r.enable(W(C({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(W(C({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Fo||this.status===Si)&&this._runAsyncValidator(r,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Sl(this.value,e)),this._events.next(new xi(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(W(C({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Po:Fo}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Si,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let r=Zb(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((r,i)=>r&&r._find(i),this)}getError(n,e){let r=e?this.get(e):this;return r?.errors?r.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,r){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||r)&&this._events.next(new xi(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,r)}_initObservables(){this.valueChanges=new E,this.statusChanges=new E}_calculateStatus(){return this._allControlsDisabled()?Po:this.errors?Dl:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Si)?Si:this._anyControlsHaveStatus(Dl)?Dl:Fo}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,n.onlySelf||this._parent?._updatePristine(n,e),i&&this._events.next(new Vo(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Bo(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){Tl(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=f0(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=p0(this._rawAsyncValidators)}_updateHasRequiredValidator(){we(()=>this._hasRequired.set(this.hasValidator(Er.required)))}};function o_(t,n){return Object.hasOwn(t,n)}function y0(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function b0(t,n,e,r){switch(e){case"name":t.setAttribute(n,e,r);break;case"disabled":case"readonly":case"required":r?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?t.setAttribute(n,e,r.toString()):t.removeAttribute(n,e);break}}var Mf=class{kind;context;control;message;constructor({kind:n,context:e,control:r}){this.kind=n,this.context=e,this.control=r}};var a_=new b("",{factory:()=>_0}),_0="always";function Hb(t,n,e=!0){let r=()=>{};n?.valueAccessor?.registerOnChange(r),n?.valueAccessor?.registerOnTouched(r),Nl(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function Ml(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function Rf(t,n){let e=t_(t);n.validator!==null?t.setValidators(Vb(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let r=n_(t);n.asyncValidator!==null?t.setAsyncValidators(Vb(r,n.asyncValidator)):typeof r=="function"&&t.setAsyncValidators([r]);let i=()=>t.updateValueAndValidity();Ml(n._rawValidators,i),Ml(n._rawAsyncValidators,i)}function Nl(t,n){let e=!1;if(t!==null){if(n.validator!==null){let i=t_(t);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==n.validator);o.length!==i.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let i=n_(t);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==n.asyncValidator);o.length!==i.length&&(e=!0,t.setAsyncValidators(o))}}}let r=()=>{};return Ml(n._rawValidators,r),Ml(n._rawAsyncValidators,r),e}function s_(t,n){t==null,Rf(t,n)}function v0(t,n){return Nl(t,n)}function D0(t){return Object.getPrototypeOf(t.constructor)===Jx}function l_(t,n){t._syncPendingControls(),n.forEach(e=>{let r=e.control;r.updateOn==="submit"&&r._pendingChange&&(e.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function C0(t,n){if(!n)return null;Array.isArray(n);let e,r,i;return n.forEach(o=>{o.constructor===Gb?e=o:D0(o)?r=o:i=o}),i||r||e||null}function w0(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}var E0=(()=>{class t{_validator=Cl;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=F(void 0);ngOnChanges(e){if(this.inputName in e){let r=this.normalizeInput(e[this.inputName].currentValue),i=this.enabled(r);this.enabledReactive.set(i),this._validator=i?this.createValidator(r):Cl,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,features:[Le]})}return t})();var S0={provide:Uo,useExisting:it(()=>d_),multi:!0};var d_=(()=>{class t extends E0{required;inputName="required";normalizeInput=ie;createValidator=e=>qb;enabled(e){return e}static \u0275fac=(()=>{let e;return function(i){return(e||(e=dt(t)))(i||t)}})();static \u0275dir=O({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(r,i){r&2&&he("required",i._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Pe([S0]),Fe]})}return t})();var Ho=class extends El{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.subscribeToReset(this.control)}subscribeToReset(n){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,n&&this.userOnReset&&(this.resetSubscription=n.events.subscribe(e=>{if(!(e instanceof jo)||this.control!==n)return;let r=n.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(n),this.customControlBindings.value=r,this.customControlHost.setCustomControlModelInput(r)),this.userOnReset?.(r)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=C0(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(n,e,r){if(super(),this.injector=n,this.renderer=e,this.rawValueAccessors=r,r?.length)try{this.valueAccessor=this.selectedValueAccessor}catch{}this.injector?.get(rt)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.control,e=this.injector?.get(Te);if(!n||!e)return;Rf(n,this);let r=e.markForCheck.bind(e);if(this.subscription=new Q,this.subscription.add(()=>this.discardPendingCustomValue(n)),typeof n.registerOnChange=="function"){let i=(o,a)=>{this.discardPendingCustomValue(n),a&&this.viewToModelUpdate(o),r()};n.registerOnChange(i),this.subscription.add(()=>n._unregisterOnChange(i))}this.subscription.add(n.valueChanges.subscribe(r)),this.subscription.add(n.statusChanges.subscribe(r)),this.subscribeToReset(n),this.parseErrorsValidator&&n.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,this.customControlHost=n,this.valueAccessor=null,this._selectedValueAccessor=null,n.listenToCustomControlModel(i=>{let o=this.control;o&&(o._pendingValue=i,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),n.listenToCustomControlOutput("touch",()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!=="submit"&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=y0(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof d_))}updateControlFromCustom(n){let e=n._pendingValue;n._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),n._pendingDirty&&n.markAsDirty(),n.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(n.value)}discardPendingCustomValue(n){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),n._pendingValue=n.value,n._pendingChange=!1,n._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(n){if(!this.isCustomControlBased)return;let e=this.control,r=this.customControlBindings;if(!e||!r)return;this.hasPendingCustomValue&&!e._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(r.value,e.value)||(this.discardPendingCustomValue(e),r.value=e.value,n.setCustomControlModelInput(e.value)),this.bindControlProperty(n,r,"touched",e.touched),this.bindControlProperty(n,r,"dirty",e.dirty),this.bindControlProperty(n,r,"valid",e.valid),this.bindControlProperty(n,r,"invalid",e.invalid),this.bindControlProperty(n,r,"pending",e.pending),this.bindControlProperty(n,r,"disabled",e.disabled);let i=this.requiredValidatorViaDi;if(i){let a=this.isRequired;n.setInputOnDirectives("required",a,(s,l)=>l!==i&&s!==a)}else this.bindControlProperty(n,r,"required",this.isRequired);let o=e.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(n,e,r,i){if(e[r]===i)return;e[r]=i;let o=n.setInputOnDirectives(r,i);this.isNativeFormElement&&!o&&(r==="disabled"||r==="required")&&this.renderer&&b0(this.renderer,n.nativeElement,r,i)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([r,i])=>new Mf({context:i,kind:r,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,r=Ze(()=>{let i=n();return i.length===0?null:i.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(e=we(r),e),dn(()=>{let i=r();i!==e&&(e=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Te)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}};var Al=class extends Il{constructor(n,e,r){super(r_(e),i_(r,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let r=this._find(n);return r||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,r={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,r={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){we(()=>{h0(this,!0,n),Object.keys(n).forEach(r=>{m0(this,!0,r),this.controls[r].setValue(n[r],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(r=>{let i=this._find(r);i&&i.patchValue(n[r],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((r,i)=>{r.reset(n?n[i]:null,W(C({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new jo(this))}getRawValue(){return this._reduceChildren({},(n,e,r)=>(n[r]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,r)=>r._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let r=this.controls[e];r&&n(r,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,r]of Object.entries(this.controls))if(this.contains(e)&&n(r))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,r,i)=>((r.enabled||this.disabled)&&(e[i]=r.value),e))}_reduceChildren(n,e){let r=n;return this._forEachChild((i,o)=>{r=e(r,i,o)}),r}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return o_(this.controls,n)?this.controls[n]:null}};var x0={provide:Sr,useExisting:it(()=>kl)},Lo=Promise.resolve(),kl=(()=>{class t extends Sr{callSetDisabledState;get submitted(){return we(this.submittedReactive)}_submitted=Ze(()=>this.submittedReactive());submittedReactive=F(!1);_directives=new Set;form;ngSubmit=new E;options;constructor(e,r,i){super(),this.callSetDisabledState=i,this.form=new Al({},Tf(e),kf(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Lo.then(()=>{let r=this._findContainer(e.path);e.control=r.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Lo.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Lo.then(()=>{let r=this._findContainer(e.path),i=new Al({});s_(i,e),r.registerControl(e.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Lo.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,r){Lo.then(()=>{this.form.get(e.path).setValue(r)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),l_(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new xl(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(r){return new(r||t)(He(Uo,10),He(Wb,10),He(a_,8))};static \u0275dir=O({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(r,i){r&1&&ee("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Pe([x0]),Fe]})}return t})();function zb(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function Ub(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var I0=class extends Il{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,r){super(r_(e),i_(r,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Tl(e)&&(e.nonNullable||e.initialValueIsDefault)&&(Ub(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){we(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new jo(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){zb(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){zb(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){Ub(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var M0=t=>t instanceof I0;var N0=(()=>{class t extends Sr{callSetDisabledState;get submitted(){return we(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Ze(()=>this._submittedReactive());_submittedReactive=F(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,r,i){super(),this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(r)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new A(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Nl(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let r=this.form.get(e.path);if(!r)throw new A(-1055,!1);return e._setupWithForm(r,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),r}getControl(e){return this.form.get(e.path)}removeControl(e){Hb(e.control||null,e,!1),w0(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,r){this.form.get(e.path).setValue(r)}onReset(){this.resetForm()}resetForm(e=void 0,r={}){this.form.reset(e,r),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,l_(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new xl(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let r=e.control,i=this.form.get(e.path);r!==i&&(Hb(r||null,e),M0(i)&&e._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let r=this.form.get(e.path);s_(r,e),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let r=this.form?.get(e.path);r&&v0(r,e)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Rf(this.form,this),this._oldForm&&Nl(this._oldForm,this)}static \u0275fac=function(r){return new(r||t)(He(Uo,10),He(Wb,10),He(a_,8))};static \u0275dir=O({type:t,features:[Fe,Le]})}return t})(),A0={provide:Sr,useExisting:it(()=>Rl)},Rl=(()=>{class t extends N0{form=null;ngSubmit=new E;get control(){return this.form}static \u0275fac=(()=>{let e;return function(i){return(e||(e=dt(t)))(i||t)}})();static \u0275dir=O({type:t,selectors:[["","formGroup",""]],hostBindings:function(r,i){r&1&&ee("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Pe([A0]),Fe]})}return t})();var Ol=new b("MAT_INPUT_VALUE_ACCESSOR");var u_=Symbol("FIELD_TREE");var f_=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),c_=class{reducer;create;brand;[f_];constructor(n,e){this.reducer=n,this.create=e}};function $o(t){return typeof t=="function"&&t[u_]===!0}var p_=new b("");var Of=class{_box;_destroyed=new S;_resizeSubject=new S;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new X(e=>{let r=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),r.unsubscribe(),this._elementObservables.delete(n)}}).pipe(ft(e=>e.filter(r=>r.target===n)),pt(e=>e.length>0),gd({bufferSize:1,refCount:!0}),Qe(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},m_=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=f(x);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,r){let i=r?.box||"content-box";return this._observers.has(i)||this._observers.set(i,new Of(i)),this._observers.get(i).observe(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var Go=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["mat-label"]]})}return t})(),T0=new b("MatError");var Ff=(()=>{class t{align="start";id=f(Ke).getId("mat-mdc-hint-");static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(r,i){r&2&&(yt("id",i.id),he("align",null),q("mat-mdc-form-field-hint-end",i.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),k0=new b("MatPrefix");var D_=new b("MatSuffix"),Pf=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[Pe([{provide:D_,useExisting:t}])]})}return t})(),C_=new b("FloatingLabelParent"),h_=(()=>{class t{_elementRef=f(k);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=f(m_);_ngZone=f(x);_parent=f(C_);_resizeSubscription=new Q;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return R0(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(r,i){r&2&&q("mdc-floating-label--float-above",i.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function R0(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let r=e.scrollWidth;return e.remove(),r}var g_="mdc-line-ripple--active",Fl="mdc-line-ripple--deactivating",y_=(()=>{class t{_elementRef=f(k);_cleanupTransitionEnd;constructor(){let e=f(x),r=f(ye);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=r.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Fl),e.add(g_)}deactivate(){this._elementRef.nativeElement.classList.add(Fl)}_handleTransitionEnd=e=>{let r=this._elementRef.nativeElement.classList,i=r.contains(Fl);e.propertyName==="opacity"&&i&&r.remove(g_,Fl)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),b_=(()=>{class t{_elementRef=f(k);_ngZone=f(x);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,r=e.querySelector(".mdc-floating-label");r?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(r.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>r.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let r=this._notch.nativeElement;!this.open||!e?r.style.width="":r.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["notch"];return G({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&Ye(e,5),o&2){let s;te(s=ne())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&q("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(et(),ct(0,"div",1),ve(1,"div",2,0),fe(3),Ce(),ct(4,"div",3))},encapsulation:2})})()}return t})(),Pl=(()=>{class t{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t})}return t})();var Wo=new b("MatFormField"),O0=new b("MAT_FORM_FIELD_DEFAULT_OPTIONS"),__="fill",F0="auto",v_="fixed",P0="translateY(-50%)",Ll=(()=>{class t{_elementRef=f(k);_changeDetectorRef=f(Te);_platform=f(oe);_idGenerator=f(Ke);_ngZone=f(x);_defaults=f(O0,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return $t(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=bo("iconPrefixContainer");_textPrefixContainerSignal=bo("textPrefixContainer");_iconSuffixContainerSignal=bo("iconSuffixContainer");_textSuffixContainerSignal=bo("textSuffixContainer");_prefixSuffixContainers=Ze(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Cy(Go);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=_n(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||F0}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let r=e||this._defaults?.appearance||__;this._appearanceSignal.set(r)}_appearanceSignal=F(__);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||v_}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||v_}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new S;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=tt();constructor(){let e=this._defaults,r=f(At);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),dn(()=>this._currentDirection=r.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=$o(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!$o(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Ze(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let r=this._control,i="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(i+e.controlType),r.controlType&&this._elementRef.nativeElement.classList.add(i+r.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=r.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=r.stateChanges?.pipe(xn([void 0,void 0]),ft(()=>[this._unwrapMaybeSignal(r.errorState),r.userAriaDescribedBy]),md(),pt(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),r.ngControl&&r.ngControl.valueChanges&&!$o(r.ngField)&&(this._valueChanges=r.ngControl.valueChanges.pipe(Qe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Jn(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Lu({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Ze(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let r=this._control?.ngField||this._control?.ngControl;if(!r)return!1;if($o(r)){let i=r();return e==="valid"?i.valid():e==="dirty"?i.dirty():e==="touched"?i.touched():e==="pending"?i.pending():e==="untouched"?!i.touched():e==="pristine"?!i.dirty():e==="invalid"?!i.valid():!1}else{let i=r;return e==="valid"?i.valid:e==="dirty"?i.dirty:e==="touched"?i.touched:e==="pending"?i.pending:e==="untouched"?i.untouched:e==="pristine"?i.pristine:e==="invalid"?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let r=this._control.describedByIds,i;if(r){let o=this._describedByIds||e;i=e.concat(r.filter(a=>a&&!o.includes(a)))}else i=e;this._control.setDescribedByIds(i),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,r=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=r?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,d=o?.getBoundingClientRect().width??0,c=this._currentDirection==="rtl"?"-1":"1",u=`${a+s}px`,p=`calc(${c} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,h=`var(--mat-mdc-form-field-label-transform, ${P0} translateX(${p}))`,_=a+s+l+d;return[h,_]}_writeOutlinedLabelStyles(e){if(e!==null){let[r,i]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=r),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let r=e.getRootNode();return r&&r!==e}return document.documentElement.contains(e)}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],r=["textPrefixContainer"],i=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function d(L,pe){L&1&&Me(0,"span",21)}function c(L,pe){if(L&1&&(v(0,"label",20),fe(1,1),ae(2,d,1,0,"span",21),D()),L&2){let g=z(2);re("floating",g._shouldLabelFloat())("monitorResize",g._hasOutline())("id",g._labelId),he("for",g._control.disableAutomaticLabeling?null:g._control.id),y(2),se(!g.hideRequiredMarker&&g._unwrapMaybeSignal(g._control.required)?2:-1)}}function u(L,pe){if(L&1&&ae(0,c,3,5,"label",20),L&2){let g=z();se(g._hasFloatingLabel()?0:-1)}}function m(L,pe){L&1&&Me(0,"div",7)}function p(L,pe){}function h(L,pe){if(L&1&&mn(0,p,0,0,"ng-template",13),L&2){z(2);let g=si(1);re("ngTemplateOutlet",g)}}function _(L,pe){if(L&1&&(v(0,"div",9),ae(1,h,1,1,null,13),D()),L&2){let g=z();re("matFormFieldNotchedOutlineOpen",g._shouldLabelFloat()),y(),se(g._forceDisplayInfixLabel()?-1:1)}}function I(L,pe){L&1&&(v(0,"div",10,2),fe(2,2),D())}function V(L,pe){L&1&&(v(0,"div",11,3),fe(2,3),D())}function Z(L,pe){}function Dn(L,pe){if(L&1&&mn(0,Z,0,0,"ng-template",13),L&2){z();let g=si(1);re("ngTemplateOutlet",g)}}function W_(L,pe){L&1&&(v(0,"div",14,4),fe(2,4),D())}function q_(L,pe){L&1&&(v(0,"div",15,5),fe(2,5),D())}function Y_(L,pe){L&1&&Me(0,"div",16)}function Z_(L,pe){L&1&&(v(0,"div",18),fe(1,6),D())}function K_(L,pe){if(L&1&&(v(0,"mat-hint",22),Y(1),D()),L&2){let g=z(2);re("id",g._hintLabelId),y(),st(g.hintLabel)}}function Q_(L,pe){if(L&1&&(v(0,"div",19),ae(1,K_,2,2,"mat-hint",22),fe(2,7),Me(3,"div",23),fe(4,8),D()),L&2){let g=z();y(),se(g.hintLabel?1:-1)}}return G({type:t,selectors:[["mat-form-field"]],contentQueries:function(pe,g,me){if(pe&1&&(Vs(me,g._labelChild,Go,5),Pn(me,Pl,5)(me,k0,5)(me,D_,5)(me,T0,5)(me,Ff,5)),pe&2){js();let nt;te(nt=ne())&&(g._formFieldControl=nt.first),te(nt=ne())&&(g._prefixChildren=nt),te(nt=ne())&&(g._suffixChildren=nt),te(nt=ne())&&(g._errorChildren=nt),te(nt=ne())&&(g._hintChildren=nt)}},viewQuery:function(pe,g){if(pe&1&&(Bs(g._iconPrefixContainerSignal,e,5)(g._textPrefixContainerSignal,r,5)(g._iconSuffixContainerSignal,i,5)(g._textSuffixContainerSignal,o,5),Ye(a,5)(e,5)(r,5)(i,5)(o,5)(h_,5)(b_,5)(y_,5)),pe&2){js(4);let me;te(me=ne())&&(g._textField=me.first),te(me=ne())&&(g._iconPrefixContainer=me.first),te(me=ne())&&(g._textPrefixContainer=me.first),te(me=ne())&&(g._iconSuffixContainer=me.first),te(me=ne())&&(g._textSuffixContainer=me.first),te(me=ne())&&(g._floatingLabel=me.first),te(me=ne())&&(g._notchedOutline=me.first),te(me=ne())&&(g._lineRipple=me.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(pe,g){pe&2&&q("mat-mdc-form-field-label-always-float",g._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",g._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",g._hasIconSuffix)("mat-form-field-invalid",g._unwrapMaybeSignal(g._control.errorState))("mat-form-field-disabled",g._unwrapMaybeSignal(g._control.disabled))("mat-form-field-autofilled",g._unwrapMaybeSignal(g._control.autofilled))("mat-form-field-appearance-fill",g.appearance=="fill")("mat-form-field-appearance-outline",g.appearance=="outline")("mat-form-field-hide-placeholder",g._hasFloatingLabel()&&!g._shouldLabelFloat())("mat-primary",g.color!=="accent"&&g.color!=="warn")("mat-accent",g.color==="accent")("mat-warn",g.color==="warn")("ng-untouched",g._shouldForward("untouched"))("ng-touched",g._shouldForward("touched"))("ng-pristine",g._shouldForward("pristine"))("ng-dirty",g._shouldForward("dirty"))("ng-valid",g._shouldForward("valid"))("ng-invalid",g._shouldForward("invalid"))("ng-pending",g._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Pe([{provide:Wo,useExisting:t},{provide:C_,useExisting:t}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(pe,g){if(pe&1&&(et(s),mn(0,u,1,1,"ng-template",null,0,ku),v(2,"div",6,1),ee("click",function(nt){return g._control.onContainerClick(nt)}),ae(4,m,1,0,"div",7),v(5,"div",8),ae(6,_,2,2,"div",9),ae(7,I,3,0,"div",10),ae(8,V,3,0,"div",11),v(9,"div",12),ae(10,Dn,1,1,null,13),fe(11),D(),ae(12,W_,3,0,"div",14),ae(13,q_,3,0,"div",15),D(),ae(14,Y_,1,0,"div",16),D(),v(15,"div",17),ae(16,Z_,2,0,"div",18)(17,Q_,5,1,"div",19),D()),pe&2){let me,nt=g._unwrapMaybeSignal(g._control.disabled);y(2),q("mdc-text-field--filled",!g._hasOutline())("mdc-text-field--outlined",g._hasOutline())("mdc-text-field--no-label",!g._hasFloatingLabel())("mdc-text-field--disabled",nt)("mdc-text-field--invalid",g._unwrapMaybeSignal(g._control.errorState)),y(2),se(!g._hasOutline()&&!nt?4:-1),y(2),se(g._hasOutline()?6:-1),y(),se(g._hasIconPrefix?7:-1),y(),se(g._hasTextPrefix?8:-1),y(2),se(!g._hasOutline()||g._forceDisplayInfixLabel()?10:-1),y(2),se(g._hasTextSuffix?12:-1),y(),se(g._hasIconSuffix?13:-1),y(),se(g._hasOutline()?-1:14),y(),q("mat-mdc-form-field-subscript-dynamic-size",g.subscriptSizing==="dynamic");let X_=g._getSubscriptMessageType();y(),se((me=X_)==="error"?16:me==="hint"?17:-1)}},dependencies:[h_,b_,Bu,y_,Ff],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return t})();var Ti=(()=>{class t{changes=new S;calendarLabel="Calendar";openCalendarLabel="Open calendar";closeCalendarLabel="Close calendar";prevMonthLabel="Previous month";nextMonthLabel="Next month";prevYearLabel="Previous year";nextYearLabel="Next year";prevMultiYearLabel="Previous 24 years";nextMultiYearLabel="Next 24 years";switchToMonthViewLabel="Choose date";switchToMultiYearViewLabel="Choose month and year";startDateLabel="Start date";endDateLabel="End date";comparisonDateLabel="Comparison range";formatYearRange(e,r){return`${e} \u2013 ${r}`}formatYearRangeLabel(e,r){return`${e} to ${r}`}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),L0=0,Zo=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=L0++;cssClasses;constructor(n,e,r,i,o,a=n,s){this.value=n,this.displayValue=e,this.ariaLabel=r,this.enabled=i,this.compareValue=a,this.rawValue=s,this.cssClasses=o instanceof Set?Array.from(o):o}},V0={passive:!1,capture:!0},Vl={passive:!0,capture:!0},w_={passive:!0},Ai=(()=>{class t{_elementRef=f(k);_ngZone=f(x);_platform=f(oe);_intl=f(Ti);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new E;previewChange=new E;activeDateChange=new E;dragStarted=new E;dragEnded=new E;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=f(j);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=f(ye),r=f(Ke);this._startDateLabelId=r.getId("mat-calendar-body-start-"),this._endDateLabelId=r.getId("mat-calendar-body-end-"),this._comparisonStartDateLabelId=r.getId("mat-calendar-body-comparison-start-"),this._comparisonEndDateLabelId=r.getId("mat-calendar-body-comparison-end-"),f(ke).load(hi),this._ngZone.runOutsideAngular(()=>{let i=this._elementRef.nativeElement,o=[e.listen(i,"touchmove",this._touchmoveHandler,V0),e.listen(i,"mouseenter",this._enterHandler,Vl),e.listen(i,"focus",this._enterHandler,Vl),e.listen(i,"mouseleave",this._leaveHandler,Vl),e.listen(i,"blur",this._leaveHandler,Vl),e.listen(i,"mousedown",this._mousedownHandler,w_),e.listen(i,"touchstart",this._mousedownHandler,w_)];this._platform.isBrowser&&o.push(e.listen("window","mouseup",this._mouseupHandler),e.listen("window","touchend",this._touchendHandler)),this._eventCleanups=o})}_cellClicked(e,r){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:r})}_emitActiveDateChange(e,r){e.enabled&&this.activeDateChange.emit({value:e.value,event:r})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let r=e.numCols,{rows:i,numCols:o}=this;(e.rows||r)&&(this._firstRowOffset=i&&i.length&&i[0].length?o-i[0].length:0),(e.cellAspectRatio||r||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/o}%`),(r||!this._cellWidth)&&(this._cellWidth=`${100/o}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,r){let i=e*this.numCols+r;return e&&(i-=this._firstRowOffset),i==this.activeCell}_focusActiveCell(e=!0){Je(()=>{setTimeout(()=>{let r=this._elementRef.nativeElement.querySelector(".mat-calendar-body-active");r&&(e||(this._skipNextFocus=!0),r.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Bf(e,this.startValue,this.endValue)}_isRangeEnd(e){return jf(e,this.startValue,this.endValue)}_isInRange(e){return Hf(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Bf(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,r,i){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let o=this.rows[r][i-1];if(!o){let a=this.rows[r-1];o=a&&a[a.length-1]}return o&&!this._isRangeEnd(o.compareValue)}_isComparisonBridgeEnd(e,r,i){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let o=this.rows[r][i+1];if(!o){let a=this.rows[r+1];o=a&&a[0]}return o&&!this._isRangeStart(o.compareValue)}_isComparisonEnd(e){return jf(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Hf(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Bf(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return jf(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Hf(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type==="focus"){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let r=this._getCellFromElement(e.target);r&&this._ngZone.run(()=>this.previewChange.emit({value:r.enabled?r:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let r=E_(e),i=r?this._getCellFromElement(r):null;r!==e.target&&(this._didDragSinceMouseDown=!0),Vf(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:i?.enabled?i:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!=="blur"&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let r=e.target&&this._getCellFromElement(e.target);!r||!this._isInRange(r.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:r.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let r=Vf(e.target);if(!r){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}r.closest(".mat-calendar-body")===this._elementRef.nativeElement&&this._ngZone.run(()=>{let i=this._getCellFromElement(r);this.dragEnded.emit({value:i?.rawValue??null,event:e})})};_touchendHandler=e=>{let r=E_(e);r&&this._mouseupHandler({target:r})};_getCellFromElement(e){let r=Vf(e);if(r){let i=r.getAttribute("data-mat-row"),o=r.getAttribute("data-mat-col");if(i&&o)return this.rows[parseInt(i)]?.[parseInt(o)]||null}return null}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){function e(l,d){return this._trackRow(d)}let r=(l,d)=>d.id;function i(l,d){if(l&1&&(ve(0,"tr",0)(1,"td",3),Y(2),Ce()()),l&2){let c=z();y(),hn("padding-top",c._cellPadding)("padding-bottom",c._cellPadding),he("colspan",c.numCols),y(),lt(" ",c.label," ")}}function o(l,d){if(l&1&&(ve(0,"td",3),Y(1),Ce()),l&2){let c=z(2);hn("padding-top",c._cellPadding)("padding-bottom",c._cellPadding),he("colspan",c._firstRowOffset),y(),lt(" ",c._firstRowOffset>=c.labelMinRequiredCells?c.label:""," ")}}function a(l,d){if(l&1){let c=oi();ve(0,"td",6)(1,"button",7),ai("click",function(m){let p=ot(c).$implicit,h=z(2);return at(h._cellClicked(p,m))})("focus",function(m){let p=ot(c).$implicit,h=z(2);return at(h._emitActiveDateChange(p,m))}),ve(2,"span",8),Y(3),Ce(),ct(4,"span",9),Ce()()}if(l&2){let c=d.$implicit,u=d.$index,m=z().$index,p=z();hn("width",p._cellWidth)("padding-top",p._cellPadding)("padding-bottom",p._cellPadding),he("data-mat-row",m)("data-mat-col",u),y(),gn(c.cssClasses),q("mat-calendar-body-disabled",!c.enabled)("mat-calendar-body-active",p._isActiveCell(m,u))("mat-calendar-body-range-start",p._isRangeStart(c.compareValue))("mat-calendar-body-range-end",p._isRangeEnd(c.compareValue))("mat-calendar-body-in-range",p._isInRange(c.compareValue))("mat-calendar-body-comparison-bridge-start",p._isComparisonBridgeStart(c.compareValue,m,u))("mat-calendar-body-comparison-bridge-end",p._isComparisonBridgeEnd(c.compareValue,m,u))("mat-calendar-body-comparison-start",p._isComparisonStart(c.compareValue))("mat-calendar-body-comparison-end",p._isComparisonEnd(c.compareValue))("mat-calendar-body-in-comparison-range",p._isInComparisonRange(c.compareValue))("mat-calendar-body-preview-start",p._isPreviewStart(c.compareValue))("mat-calendar-body-preview-end",p._isPreviewEnd(c.compareValue))("mat-calendar-body-in-preview",p._isInPreview(c.compareValue)),yt("tabIndex",p._isActiveCell(m,u)?0:-1),he("aria-label",c.ariaLabel)("aria-disabled",!c.enabled||null)("aria-pressed",p._isSelected(c.compareValue))("aria-current",p.todayValue===c.compareValue?"date":null)("aria-describedby",p._getDescribedby(c.compareValue)),y(),q("mat-calendar-body-selected",p._isSelected(c.compareValue))("mat-calendar-body-comparison-identical",p._isComparisonIdentical(c.compareValue))("mat-calendar-body-today",p.todayValue===c.compareValue),y(),lt(" ",c.displayValue," ")}}function s(l,d){if(l&1&&(ve(0,"tr",1),ae(1,o,2,6,"td",4),Yt(2,a,5,49,"td",5,r),Ce()),l&2){let c=d.$implicit,u=d.$index,m=z();y(),se(u===0&&m._firstRowOffset?1:-1),y(),Zt(c)}}return G({type:t,selectors:[["","mat-calendar-body",""]],hostAttrs:[1,"mat-calendar-body"],inputs:{label:"label",rows:"rows",todayValue:"todayValue",startValue:"startValue",endValue:"endValue",labelMinRequiredCells:"labelMinRequiredCells",numCols:"numCols",activeCell:"activeCell",isRange:"isRange",cellAspectRatio:"cellAspectRatio",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",previewStart:"previewStart",previewEnd:"previewEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedValueChange:"selectedValueChange",previewChange:"previewChange",activeDateChange:"activeDateChange",dragStarted:"dragStarted",dragEnded:"dragEnded"},exportAs:["matCalendarBody"],features:[Le],decls:11,vars:11,consts:[["aria-hidden","true"],["role","row"],[1,"mat-calendar-body-hidden-label",3,"id"],[1,"mat-calendar-body-label"],[1,"mat-calendar-body-label",3,"paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container",3,"width","paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container"],["type","button",1,"mat-calendar-body-cell",3,"click","focus","tabindex"],[1,"mat-calendar-body-cell-content","mat-focus-indicator"],["aria-hidden","true",1,"mat-calendar-body-cell-preview"]],template:function(d,c){d&1&&(ae(0,i,3,6,"tr",0),Yt(1,s,4,1,"tr",1,e,!0),ve(3,"span",2),Y(4),Ce(),ve(5,"span",2),Y(6),Ce(),ve(7,"span",2),Y(8),Ce(),ve(9,"span",2),Y(10),Ce()),d&2&&(se(c._firstRowOffset<c.labelMinRequiredCells?0:-1),y(),Zt(c.rows),y(2),yt("id",c._startDateLabelId),y(),lt(" ",c.startDateAccessibleName,`
`),y(),yt("id",c._endDateLabelId),y(),lt(" ",c.endDateAccessibleName,`
`),y(),yt("id",c._comparisonStartDateLabelId),y(),Ln(" ",c.comparisonDateAccessibleName," ",c.startDateAccessibleName,`
`),y(),yt("id",c._comparisonEndDateLabelId),y(),Ln(" ",c.comparisonDateAccessibleName," ",c.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--%NS%mat-datepicker-calendar-body-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-body-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-datepicker-calendar-body-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--%NS%mat-datepicker-calendar-date-preview-state-outline-color, var(--%NS%mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--%NS%mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--%NS%mat-datepicker-calendar-date-text-color, var(--%NS%mat-sys-on-surface));
  border-color: var(--%NS%mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
.mat-calendar-body-cell-content::before {
  border-radius: 50%;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--%NS%mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--%NS%mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-state-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-datepicker-calendar-date-selected-state-text-color, var(--%NS%mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--%NS%mat-datepicker-calendar-date-today-selected-state-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--%NS%mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--%NS%mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2})})()}return t})();function Lf(t){return t?.nodeName==="TD"}function Vf(t){let n;return Lf(t)?n=t:Lf(t.parentNode)?n=t.parentNode:Lf(t.parentNode?.parentNode)&&(n=t.parentNode.parentNode),n?.getAttribute("data-mat-row")!=null?n:null}function Bf(t,n,e){return e!==null&&n!==e&&t<e&&t===n}function jf(t,n,e){return n!==null&&n!==e&&t>=n&&t===e}function Hf(t,n,e,r){return r&&n!==null&&e!==null&&n!==e&&t>=n&&t<=e}function E_(t){let n=t.changedTouches[0];return document.elementFromPoint(n.clientX,n.clientY)}var Tt=class{start;end;_disableStructuralEquivalency;constructor(n,e){this.start=n,this.end=e}},Ko=(()=>{class t{selection;_adapter;_selectionChanged=new S;selectionChanged=this._selectionChanged;constructor(e,r){this.selection=e,this._adapter=r,this.selection=e}updateSelection(e,r){let i=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:r,oldValue:i})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static \u0275fac=function(r){vu()};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})(),B0=(()=>{class t extends Ko{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new t(this._adapter);return e.updateSelection(this.selection,this),e}static \u0275fac=function(r){return new(r||t)(U(ze))};static \u0275prov=le({token:t,factory:t.\u0275fac})}return t})();var N_={provide:Ko,useFactory:()=>f(Ko,{optional:!0,skipSelf:!0})||new B0(f(ze))};var A_=new b("MAT_DATE_RANGE_SELECTION_STRATEGY");var zf=7,j0=0,S_=(()=>{class t{_changeDetectorRef=f(Te);_dateFormats=f(Bn,{optional:!0});_dateAdapter=f(ze,{optional:!0});_dir=f(At,{optional:!0});_rangeStrategy=f(A_,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let r=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),this._hasSameMonthAndYear(r,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Tt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new E;_userSelection=new E;dragStarted=new E;dragEnded=new E;activeDateChange=new E;_matCalendarBody;_monthLabel=F("");_weeks=F([]);_firstWeekOffset=F(0);_rangeStart=F(null);_rangeEnd=F(null);_comparisonRangeStart=F(null);_comparisonRangeEnd=F(null);_previewStart=F(null);_previewEnd=F(null);_isRange=F(!1);_todayDate=F(null);_weekdays=F([]);constructor(){f(ke).load(yn),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(xn(null)).subscribe(()=>this._init())}ngOnChanges(e){let r=e.comparisonStart||e.comparisonEnd;r&&!r.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let r=e.value,i=this._getDateFromDayOfMonth(r),o,a;this._selected instanceof Tt?(o=this._getDateInCurrentMonth(this._selected.start),a=this._getDateInCurrentMonth(this._selected.end)):o=a=this._getDateInCurrentMonth(this._selected),(o!==r||a!==r)&&this.selectedChange.emit(i),this._userSelection.emit({value:i,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let r=e.value,i=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(r),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let r=this._activeDate,i=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!bn(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(r,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames("short")[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((zf+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%zf),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:r}){if(this._rangeStrategy){let i=r?r.rawValue:null,o=this._rangeStrategy.createPreview(i,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(o.start)),this._previewEnd.set(this._getCellCompareValue(o.end)),this.activeDrag&&i){let a=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,i,e);a&&(this._previewStart.set(this._getCellCompareValue(a.start)),this._previewEnd.set(this._getCellCompareValue(a.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let r=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:r??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),r=this._dateAdapter.getDayOfWeekNames("narrow"),o=this._dateAdapter.getDayOfWeekNames("long").map((a,s)=>({long:a,narrow:r[s],id:j0++}));this._weekdays.set(o.slice(e).concat(o.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),r=this._dateAdapter.getDateNames(),i=[[]];for(let o=0,a=this._firstWeekOffset();o<e;o++,a++){a==zf&&(i.push([]),a=0);let s=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),o+1),l=this._shouldEnableDate(s),d=this._dateAdapter.format(s,this._dateFormats.display.dateA11yLabel),c=this.dateClass?this.dateClass(s,"month"):void 0;i[i.length-1].push(new Zo(o+1,r[o],d,l,c,this._getCellCompareValue(s),s))}this._weeks.set(i)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,r){return!!(e&&r&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(r)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(r))}_getCellCompareValue(e){if(e){let r=this._dateAdapter.getYear(e),i=this._dateAdapter.getMonth(e),o=this._dateAdapter.getDate(e);return new Date(r,i,o).getTime()}return null}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setRanges(e){e instanceof Tt?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=(i,o)=>o.id;function r(i,o){if(i&1&&(v(0,"th",2)(1,"span",6),Y(2),D(),v(3,"span",3),Y(4),D()()),i&2){let a=o.$implicit;y(2),st(a.long),y(2),st(a.narrow)}}return G({type:t,selectors:[["mat-month-view"]],viewQuery:function(o,a){if(o&1&&Ye(Ai,5),o&2){let s;te(s=ne())&&(a._matCalendarBody=s.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName",activeDrag:"activeDrag"},outputs:{selectedChange:"selectedChange",_userSelection:"_userSelection",dragStarted:"dragStarted",dragEnded:"dragEnded",activeDateChange:"activeDateChange"},exportAs:["matMonthView"],features:[Le],decls:8,vars:14,consts:[["role","grid",1,"mat-calendar-table"],[1,"mat-calendar-table-header"],["scope","col"],["aria-hidden","true"],["colspan","7",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","previewChange","dragStarted","dragEnded","keyup","keydown","label","rows","todayValue","startValue","endValue","comparisonStart","comparisonEnd","previewStart","previewEnd","isRange","labelMinRequiredCells","activeCell","startDateAccessibleName","endDateAccessibleName"],[1,"cdk-visually-hidden"]],template:function(o,a){o&1&&(v(0,"table",0)(1,"thead",1)(2,"tr"),Yt(3,r,5,2,"th",2,e),D(),v(5,"tr",3),Me(6,"th",4),D()(),v(7,"tbody",5),ee("selectedValueChange",function(l){return a._dateSelected(l)})("activeDateChange",function(l){return a._updateActiveDate(l)})("previewChange",function(l){return a._previewChanged(l)})("dragStarted",function(l){return a.dragStarted.emit(l)})("dragEnded",function(l){return a._dragEnded(l)})("keyup",function(l){return a._handleCalendarBodyKeyup(l)})("keydown",function(l){return a._handleCalendarBodyKeydown(l)}),D()()),o&2&&(y(3),Zt(a._weekdays()),y(4),re("label",a._monthLabel())("rows",a._weeks())("todayValue",a._todayDate())("startValue",a._rangeStart())("endValue",a._rangeEnd())("comparisonStart",a._comparisonRangeStart())("comparisonEnd",a._comparisonRangeEnd())("previewStart",a._previewStart())("previewEnd",a._previewEnd())("isRange",a._isRange())("labelMinRequiredCells",3)("activeCell",a._dateAdapter.getDate(a.activeDate)-1)("startDateAccessibleName",a.startDateAccessibleName)("endDateAccessibleName",a.endDateAccessibleName))},dependencies:[Ai],encapsulation:2})})()}return t})(),_t=24,Uf=4,x_=(()=>{class t{_changeDetectorRef=f(Te);_dateAdapter=f(ze,{optional:!0});_dir=f(At,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let r=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),T_(this._dateAdapter,r,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Tt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new E;yearSelected=new E;activeDateChange=new E;_matCalendarBody;_years=F([]);_todayYear=F(0);_selectedYear=F(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(xn(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let r=this._dateAdapter.getYear(this._activeDate)-qo(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),i=[];for(let o=0,a=[];o<_t;o++)a.push(r+o),a.length==Uf&&(i.push(a.map(s=>this._createCellForYear(s))),a=[]);this._years.set(i),this._changeDetectorRef.markForCheck()}_yearSelected(e){let r=e.value,i=this._dateAdapter.createDate(r,0,1),o=this._getDateFromYear(r);this.yearSelected.emit(i),this.selectedChange.emit(o)}_updateActiveDate(e){let r=e.value,i=this._activeDate;this.activeDate=this._getDateFromYear(r),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let r=this._activeDate,i=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Uf);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Uf);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-qo(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,_t-qo(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-_t*10:-_t);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?_t*10:_t);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(r,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return qo(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let r=this._dateAdapter.getMonth(this.activeDate),i=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,r,1));return this._dateAdapter.createDate(e,r,Math.min(this._dateAdapter.getDate(this.activeDate),i))}_createCellForYear(e){let r=this._dateAdapter.createDate(e,0,1),i=this._dateAdapter.getYearName(r),o=this.dateClass?this.dateClass(r,"multi-year"):void 0;return new Zo(e,i,i,this._shouldEnableYear(e),o)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let r=this._dateAdapter.createDate(e,0,1);for(let i=r;this._dateAdapter.getYear(i)==e;i=this._dateAdapter.addCalendarDays(i,1))if(this.dateFilter(i))return!0;return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof Tt){let r=e.start||e.end;r&&this._selectedYear.set(this._dateAdapter.getYear(r))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["mat-multi-year-view"]],viewQuery:function(r,i){if(r&1&&Ye(Ai,5),r&2){let o;te(o=ne())&&(i._matCalendarBody=o.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",activeDateChange:"activeDateChange"},exportAs:["matMultiYearView"],decls:5,vars:7,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","rows","todayValue","startValue","endValue","numCols","cellAspectRatio","activeCell"]],template:function(r,i){r&1&&(v(0,"table",0)(1,"thead",1)(2,"tr"),Me(3,"th",2),D()(),v(4,"tbody",3),ee("selectedValueChange",function(a){return i._yearSelected(a)})("activeDateChange",function(a){return i._updateActiveDate(a)})("keyup",function(a){return i._handleCalendarBodyKeyup(a)})("keydown",function(a){return i._handleCalendarBodyKeydown(a)}),D()()),r&2&&(y(4),re("rows",i._years())("todayValue",i._todayYear())("startValue",i._selectedYear())("endValue",i._selectedYear())("numCols",4)("cellAspectRatio",4/7)("activeCell",i._getActiveCell()))},dependencies:[Ai],encapsulation:2})}return t})();function T_(t,n,e,r,i){let o=t.getYear(n),a=t.getYear(e),s=k_(t,r,i);return Math.floor((o-s)/_t)===Math.floor((a-s)/_t)}function qo(t,n,e,r){let i=t.getYear(n);return H0(i-k_(t,e,r),_t)}function k_(t,n,e){let r=0;return e?r=t.getYear(e)-_t+1:n&&(r=t.getYear(n)),r}function H0(t,n){return(t%n+n)%n}var I_=(()=>{class t{_changeDetectorRef=f(Te);_dateFormats=f(Bn,{optional:!0});_dateAdapter=f(ze,{optional:!0});_dir=f(At,{optional:!0});_rerenderSubscription=Q.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let r=this._activeDate,i=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(i,this.minDate,this.maxDate),this._dateAdapter.getYear(r)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof Tt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new E;monthSelected=new E;activeDateChange=new E;_matCalendarBody;_months=F([]);_yearLabel=F("");_todayMonth=F(null);_selectedMonth=F(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(xn(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let r=e.value,i=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),r,1);this.monthSelected.emit(i);let o=this._getDateFromMonth(r);this.selectedChange.emit(o)}_updateActiveDate(e){let r=e.value,i=this._activeDate;this.activeDate=this._getDateFromMonth(r),this._dateAdapter.compareDate(i,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let r=this._activeDate,i=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,i?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,i?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(r,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames("short");this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(r=>r.map(i=>this._createCellForMonth(i,e[i])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let r=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),i=this._dateAdapter.getNumDaysInMonth(r);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),i))}_createCellForMonth(e,r){let i=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),o=this._dateAdapter.format(i,this._dateFormats.display.monthYearA11yLabel),a=this.dateClass?this.dateClass(i,"year"):void 0;return new Zo(e,r.toLocaleUpperCase(),o,this._shouldEnableMonth(e),a)}_shouldEnableMonth(e){let r=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(r,e)||this._isYearAndMonthBeforeMinDate(r,e))return!1;if(!this.dateFilter)return!0;let i=this._dateAdapter.createDate(r,e,1);for(let o=i;this._dateAdapter.getMonth(o)==e;o=this._dateAdapter.addCalendarDays(o,1))if(this.dateFilter(o))return!0;return!1}_isYearAndMonthAfterMaxDate(e,r){if(this.maxDate){let i=this._dateAdapter.getYear(this.maxDate),o=this._dateAdapter.getMonth(this.maxDate);return e>i||e===i&&r>o}return!1}_isYearAndMonthBeforeMinDate(e,r){if(this.minDate){let i=this._dateAdapter.getYear(this.minDate),o=this._dateAdapter.getMonth(this.minDate);return e<i||e===i&&r<o}return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedMonth(e){e instanceof Tt?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["mat-year-view"]],viewQuery:function(r,i){if(r&1&&Ye(Ai,5),r&2){let o;te(o=ne())&&(i._matCalendarBody=o.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",monthSelected:"monthSelected",activeDateChange:"activeDateChange"},exportAs:["matYearView"],decls:5,vars:9,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","label","rows","todayValue","startValue","endValue","labelMinRequiredCells","numCols","cellAspectRatio","activeCell"]],template:function(r,i){r&1&&(v(0,"table",0)(1,"thead",1)(2,"tr"),Me(3,"th",2),D()(),v(4,"tbody",3),ee("selectedValueChange",function(a){return i._monthSelected(a)})("activeDateChange",function(a){return i._updateActiveDate(a)})("keyup",function(a){return i._handleCalendarBodyKeyup(a)})("keydown",function(a){return i._handleCalendarBodyKeydown(a)}),D()()),r&2&&(y(4),re("label",i._yearLabel())("rows",i._months())("todayValue",i._todayMonth())("startValue",i._selectedMonth())("endValue",i._selectedMonth())("labelMinRequiredCells",2)("numCols",4)("cellAspectRatio",4/7)("activeCell",i._dateAdapter.getMonth(i.activeDate)))},dependencies:[Ai],encapsulation:2})}return t})(),R_=(()=>{class t{_intl=f(Ti);calendar=f($f);_dateAdapter=f(ze,{optional:!0});_dateFormats=f(Bn,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){f(ke).load(yn);let e=f(Te);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView=="month"?"multi-year":"month"}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?-1:-_t))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?1:_t))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,r=this._intl,i=this._dateAdapter;e.currentView==="month"?(this._periodButtonText=i.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=i.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=r.switchToMultiYearViewLabel,this._prevButtonLabel=r.prevMonthLabel,this._nextButtonLabel=r.nextMonthLabel):e.currentView==="year"?(this._periodButtonText=i.getYearName(e.activeDate),this._periodButtonDescription=i.getYearName(e.activeDate),this._periodButtonLabel=r.switchToMonthViewLabel,this._prevButtonLabel=r.prevYearLabel,this._nextButtonLabel=r.nextYearLabel):(this._periodButtonText=r.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=r.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=r.switchToMonthViewLabel,this._prevButtonLabel=r.prevMultiYearLabel,this._nextButtonLabel=r.nextMultiYearLabel)}_isSameView(e,r){return this.calendar.currentView=="month"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(r)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(r):this.calendar.currentView=="year"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(r):T_(this._dateAdapter,e,r,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let r=this._dateAdapter.getYear(this.calendar.activeDate)-qo(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),i=r+_t-1,o=this._dateAdapter.getYearName(this._dateAdapter.createDate(r,0,1)),a=this._dateAdapter.getYearName(this._dateAdapter.createDate(i,0,1));return[o,a]}_periodButtonLabelId=f(Ke).getId("mat-calendar-period-label-");static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){return G({type:t,selectors:[["mat-calendar-header"]],exportAs:["matCalendarHeader"],ngContentSelectors:["*"],decls:17,vars:13,consts:[[1,"mat-calendar-header"],[1,"mat-calendar-controls"],["aria-live","polite",1,"cdk-visually-hidden",3,"id"],["matButton","","type","button",1,"mat-calendar-period-button",3,"click"],["aria-hidden","true"],["viewBox","0 0 10 5","focusable","false","aria-hidden","true",1,"mat-calendar-arrow"],["points","0,0 5,5 10,0"],[1,"mat-calendar-spacer"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-previous-button",3,"click","disabled","matTooltip"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-next-button",3,"click","disabled","matTooltip"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"]],template:function(i,o){i&1&&(et(),v(0,"div",0)(1,"div",1)(2,"span",2),Y(3),D(),v(4,"button",3),ee("click",function(){return o.currentPeriodClicked()}),v(5,"span",4),Y(6),D(),fr(),v(7,"svg",5),Me(8,"polygon",6),D()(),eo(),Me(9,"div",7),fe(10),v(11,"button",8),ee("click",function(){return o.previousClicked()}),fr(),v(12,"svg",9),Me(13,"path",10),D()(),eo(),v(14,"button",11),ee("click",function(){return o.nextClicked()}),fr(),v(15,"svg",9),Me(16,"path",12),D()()()()),i&2&&(y(2),re("id",o._periodButtonLabelId),y(),st(o.periodButtonDescription),y(),he("aria-label",o.periodButtonLabel)("aria-describedby",o._periodButtonLabelId),y(2),st(o.periodButtonText),y(),q("mat-calendar-invert",o.calendar.currentView!=="month"),y(4),re("disabled",!o.previousEnabled())("matTooltip",o.prevButtonLabel),he("aria-label",o.prevButtonLabel),y(3),re("disabled",!o.nextEnabled())("matTooltip",o.nextButtonLabel),he("aria-label",o.nextButtonLabel))},dependencies:[Sf,xf,Lb],encapsulation:2})})()}return t})(),$f=(()=>{class t{_dateAdapter=f(ze,{optional:!0});_dateFormats=f(Bn,{optional:!0});_changeDetectorRef=f(Te);_elementRef=f(k);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get selected(){return this._selected}set selected(e){e instanceof Tt?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new E;yearSelected=new E;monthSelected=new E;viewChanged=new E(!0);_userSelection=new E;_userDragDrop=new E;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let r=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),r&&(this.stateChanges.next(),this.viewChanged.emit(r))}_currentView;_activeDrag=null;stateChanges=new S;constructor(){this._intlChanges=f(Ti).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new vn(this.headerComponent||R_),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let r=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,i=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,o=r||i||e.dateFilter;if(o&&!o.firstChange){let a=this._getCurrentViewComponent();a&&(this._elementRef.nativeElement.contains(fi())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),a._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let r=e.value;(this.selected instanceof Tt||r&&!this._dateAdapter.sameDate(r,this.selected))&&this.selectedChange.emit(r),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,r){this.activeDate=e,this.currentView=r}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){function e(a,s){}function r(a,s){if(a&1){let l=oi();v(0,"mat-month-view",4),di("activeDateChange",function(c){ot(l);let u=z();return yo(u.activeDate,c)||(u.activeDate=c),at(c)}),ee("_userSelection",function(c){ot(l);let u=z();return at(u._dateSelected(c))})("dragStarted",function(c){ot(l);let u=z();return at(u._dragStarted(c))})("dragEnded",function(c){ot(l);let u=z();return at(u._dragEnded(c))}),D()}if(a&2){let l=z();li("activeDate",l.activeDate),re("selected",l.selected)("dateFilter",l.dateFilter)("maxDate",l.maxDate)("minDate",l.minDate)("dateClass",l.dateClass)("comparisonStart",l.comparisonStart)("comparisonEnd",l.comparisonEnd)("startDateAccessibleName",l.startDateAccessibleName)("endDateAccessibleName",l.endDateAccessibleName)("activeDrag",l._activeDrag)}}function i(a,s){if(a&1){let l=oi();v(0,"mat-year-view",5),di("activeDateChange",function(c){ot(l);let u=z();return yo(u.activeDate,c)||(u.activeDate=c),at(c)}),ee("monthSelected",function(c){ot(l);let u=z();return at(u._monthSelectedInYearView(c))})("selectedChange",function(c){ot(l);let u=z();return at(u._goToDateInView(c,"month"))}),D()}if(a&2){let l=z();li("activeDate",l.activeDate),re("selected",l.selected)("dateFilter",l.dateFilter)("maxDate",l.maxDate)("minDate",l.minDate)("dateClass",l.dateClass)}}function o(a,s){if(a&1){let l=oi();v(0,"mat-multi-year-view",6),di("activeDateChange",function(c){ot(l);let u=z();return yo(u.activeDate,c)||(u.activeDate=c),at(c)}),ee("yearSelected",function(c){ot(l);let u=z();return at(u._yearSelectedInMultiYearView(c))})("selectedChange",function(c){ot(l);let u=z();return at(u._goToDateInView(c,"year"))}),D()}if(a&2){let l=z();li("activeDate",l.activeDate),re("selected",l.selected)("dateFilter",l.dateFilter)("maxDate",l.maxDate)("minDate",l.minDate)("dateClass",l.dateClass)}}return G({type:t,selectors:[["mat-calendar"]],viewQuery:function(s,l){if(s&1&&Ye(S_,5)(I_,5)(x_,5),s&2){let d;te(d=ne())&&(l.monthView=d.first),te(d=ne())&&(l.yearView=d.first),te(d=ne())&&(l.multiYearView=d.first)}},hostAttrs:[1,"mat-calendar"],inputs:{headerComponent:"headerComponent",startAt:"startAt",startView:"startView",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",_userSelection:"_userSelection",_userDragDrop:"_userDragDrop"},exportAs:["matCalendar"],features:[Pe([N_]),Le],decls:5,vars:2,consts:[[3,"cdkPortalOutlet"],["cdkMonitorSubtreeFocus","","tabindex","-1",1,"mat-calendar-content"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","_userSelection","dragStarted","dragEnded","activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDateChange","monthSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","yearSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"]],template:function(s,l){if(s&1&&(mn(0,e,0,0,"ng-template",0),v(1,"div",1),ae(2,r,1,11,"mat-month-view",2)(3,i,1,6,"mat-year-view",3)(4,o,1,6,"mat-multi-year-view",3),D()),s&2){let d;re("cdkPortalOutlet",l._calendarHeaderPortal),y(2),se((d=l.currentView)==="month"?2:d==="year"?3:d==="multi-year"?4:-1)}},dependencies:[Ef,nf,S_,I_,x_],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

button.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--%NS%mat-datepicker-calendar-period-button-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-period-button-text-weight, var(--%NS%mat-sys-title-small-weight));
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-datepicker-calendar-period-button-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--%NS%mat-datepicker-calendar-period-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--%NS%mat-datepicker-calendar-navigation-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--%NS%mat-datepicker-calendar-header-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-size: var(--%NS%mat-datepicker-calendar-header-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-header-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--%NS%mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return t})(),z0=new b("mat-datepicker-scroll-strategy",{providedIn:"root",factory:()=>{let t=f(j);return()=>Ci(t)}}),O_=(()=>{class t{_elementRef=f(k);_animationsDisabled=tt();_changeDetectorRef=f(Te);_globalModel=f(Ko);_dateAdapter=f(ze);_ngZone=f(x);_rangeSelectionStrategy=f(A_,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new S;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(f(ke).load(yn),this._closeButtonText=f(Ti).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,r=f(ye);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[r.listen(e,"animationstart",this._handleAnimationEvent),r.listen(e,"animationend",this._handleAnimationEvent),r.listen(e,"animationcancel",this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let r=this._model.selection,i=e.value,o=r instanceof Tt;if(o&&this._rangeSelectionStrategy){let a=this._rangeSelectionStrategy.selectionFinished(i,r,e.event);this._model.updateSelection(a,this)}else i&&(o||!this._dateAdapter.sameDate(i,r))&&this._model.add(i);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add("mat-datepicker-content-exit"),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let r=this._elementRef.nativeElement;e.target!==r||!e.animationName.startsWith("_mat-datepicker-content")||(clearTimeout(this._animationFallback),this._isAnimating=e.type==="animationstart",r.classList.toggle("mat-datepicker-content-animating",this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,r){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,r&&this._changeDetectorRef.detectChanges()}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){function e(r,i){}return G({type:t,selectors:[["mat-datepicker-content"]],viewQuery:function(i,o){if(i&1&&Ye($f,5),i&2){let a;te(a=ne())&&(o._calendar=a.first)}},hostAttrs:[1,"mat-datepicker-content"],hostVars:6,hostBindings:function(i,o){i&2&&(gn(o.color?"mat-"+o.color:""),q("mat-datepicker-content-touch",o.datepicker.touchUi)("mat-datepicker-content-animations-enabled",!o._animationsDisabled))},inputs:{color:"color"},exportAs:["matDatepickerContent"],decls:5,vars:26,consts:[["cdkTrapFocus","","role","dialog",1,"mat-datepicker-content-container"],[3,"yearSelected","monthSelected","viewChanged","_userSelection","_userDragDrop","id","startAt","startView","minDate","maxDate","dateFilter","headerComponent","selected","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName"],[3,"cdkPortalOutlet"],["type","button","matButton","elevated",1,"mat-datepicker-close-button",3,"focus","blur","click","color"]],template:function(i,o){i&1&&(v(0,"div",0)(1,"mat-calendar",1),ee("yearSelected",function(s){return o.datepicker._selectYear(s)})("monthSelected",function(s){return o.datepicker._selectMonth(s)})("viewChanged",function(s){return o.datepicker._viewChanged(s)})("_userSelection",function(s){return o._handleUserSelection(s)})("_userDragDrop",function(s){return o._handleUserDragDrop(s)}),D(),mn(2,e,0,0,"ng-template",2),v(3,"button",3),ee("focus",function(){return o._closeButtonFocused=!0})("blur",function(){return o._closeButtonFocused=!1})("click",function(){return o.datepicker.close()}),Y(4),D()()),i&2&&(q("mat-datepicker-content-container-with-custom-header",o.datepicker.calendarHeaderComponent)("mat-datepicker-content-container-with-actions",o._actionsPortal),he("aria-modal",!0)("aria-labelledby",o._dialogLabelId??void 0),y(),gn(o.datepicker.panelClass),re("id",o.datepicker.id)("startAt",o.datepicker.startAt)("startView",o.datepicker.startView)("minDate",o.datepicker._getMinDate())("maxDate",o.datepicker._getMaxDate())("dateFilter",o.datepicker._getDateFilter())("headerComponent",o.datepicker.calendarHeaderComponent)("selected",o._getSelected())("dateClass",o.datepicker.dateClass)("comparisonStart",o.comparisonStart)("comparisonEnd",o.comparisonEnd)("startDateAccessibleName",o.startDateAccessibleName)("endDateAccessibleName",o.endDateAccessibleName),y(),re("cdkPortalOutlet",o._actionsPortal),y(),q("cdk-visually-hidden",!o._closeButtonFocused),re("color",o.color||"primary"),y(),st(o._closeButtonText))},dependencies:[rf,$f,Ef,Sf],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-dialog-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-datepicker-content {
  display: block;
  background-color: var(--%NS%mat-datepicker-calendar-container-background-color, var(--%NS%mat-sys-surface-container-high));
  color: var(--%NS%mat-datepicker-calendar-container-text-color, var(--%NS%mat-sys-on-surface));
  box-shadow: var(--%NS%mat-datepicker-calendar-container-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-shape, var(--%NS%mat-sys-corner-large));
}
.mat-datepicker-content.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dropdown-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content .mat-calendar {
  width: 296px;
  height: 354px;
}
.mat-datepicker-content .mat-datepicker-content-container-with-custom-header .mat-calendar {
  height: auto;
}
.mat-datepicker-content .mat-datepicker-close-button {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.mat-datepicker-content-animating .mat-datepicker-content .mat-datepicker-close-button {
  display: none;
}

.mat-datepicker-content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mat-datepicker-content-touch {
  display: block;
  max-height: 80vh;
  box-shadow: var(--%NS%mat-datepicker-calendar-container-touch-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-touch-shape, var(--%NS%mat-sys-corner-extra-large));
  position: relative;
  overflow: visible;
  min-height: fit-content;
}
.mat-datepicker-content-touch.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dialog-enter 150ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content-touch .mat-datepicker-content-container {
  min-height: fit-content;
  max-height: 788px;
  min-width: 250px;
  max-width: 750px;
}
.mat-datepicker-content-touch .mat-calendar {
  width: 100%;
  height: auto;
}

.mat-datepicker-content-exit.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-exit 100ms linear;
}

@media all and (orientation: landscape) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 64vh;
    height: 80vh;
  }
}
@media all and (orientation: portrait) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 80vw;
    height: 100vw;
  }
}
`],encapsulation:2})})()}return t})(),M_=(()=>{class t{_injector=f(j);_viewContainerRef=f(gt);_dateAdapter=f(ze,{optional:!0});_dir=f(At,{optional:!0});_model=f(Ko);_animationsDisabled=tt();_scrollStrategy=f(z0);_inputStateChanges=Q.EMPTY;_document=f(P);calendarHeaderComponent;get startAt(){return this._startAt||(this.datepickerInput?this.datepickerInput.getStartValue():null)}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get color(){return this._color||(this.datepickerInput?this.datepickerInput.getThemePalette():void 0)}set color(e){this._color=e}_color;touchUi=!1;get disabled(){return this._disabled===void 0&&this.datepickerInput?this.datepickerInput.disabled:!!this._disabled}set disabled(e){e!==this._disabled&&(this._disabled=e,this.stateChanges.next(void 0))}_disabled;xPosition="start";yPosition="below";restoreFocus=!0;yearSelected=new E;monthSelected=new E;viewChanged=new E(!0);dateClass;openedStream=new E;closedStream=new E;get panelClass(){return this._panelClass}set panelClass(e){this._panelClass=ob(e)}_panelClass;get opened(){return this._opened}set opened(e){e?this.open():this.close()}_opened=!1;id=f(Ke).getId("mat-datepicker-");_getMinDate(){return this.datepickerInput&&this.datepickerInput.min}_getMaxDate(){return this.datepickerInput&&this.datepickerInput.max}_getDateFilter(){return this.datepickerInput&&this.datepickerInput.dateFilter}_overlayRef=null;_componentRef=null;_focusedElementBeforeOpen=null;_backdropHarnessClass=`${this.id}-backdrop`;_actionsPortal=null;datepickerInput;stateChanges=new S;_changeDetectorRef=f(Te);constructor(){this._dateAdapter,this._model.selectionChanged.subscribe(()=>{this._changeDetectorRef.markForCheck()})}ngOnChanges(e){let r=e.xPosition||e.yPosition;if(r&&!r.firstChange&&this._overlayRef){let i=this._overlayRef.getConfig().positionStrategy;i instanceof Di&&(this._setConnectedPositions(i),this.opened&&this._overlayRef.updatePosition())}this.stateChanges.next(void 0)}ngOnDestroy(){this._destroyOverlay(),this.close(),this._inputStateChanges.unsubscribe(),this.stateChanges.complete()}select(e){this._model.add(e)}_selectYear(e){this.yearSelected.emit(e)}_selectMonth(e){this.monthSelected.emit(e)}_viewChanged(e){this.viewChanged.emit(e)}registerInput(e){return this.datepickerInput,this._inputStateChanges.unsubscribe(),this.datepickerInput=e,this._inputStateChanges=e.stateChanges.subscribe(()=>this.stateChanges.next(void 0)),this._model}registerActions(e){this._actionsPortal,this._actionsPortal=e,this._componentRef?.instance._assignActions(e,!0)}removeActions(e){e===this._actionsPortal&&(this._actionsPortal=null,this._componentRef?.instance._assignActions(null,!0))}open(){this._opened||this.disabled||this._componentRef?.instance._isAnimating||(this.datepickerInput,this._focusedElementBeforeOpen=fi(),this._openOverlay(),this._opened=!0,this.openedStream.emit())}close(){if(!this._opened||this._componentRef?.instance._isAnimating)return;let e=this.restoreFocus&&this._focusedElementBeforeOpen&&typeof this._focusedElementBeforeOpen.focus=="function",r=()=>{this._opened&&(this._opened=!1,this.closedStream.emit())};if(this._componentRef){let{instance:i,location:o}=this._componentRef;i._animationDone.pipe(pd(1)).subscribe(()=>{let a=this._document.activeElement;e&&(!a||a===this._document.activeElement||o.nativeElement.contains(a))&&this._focusedElementBeforeOpen.focus(),this._focusedElementBeforeOpen=null,this._destroyOverlay()}),i._startExitAnimation()}e?setTimeout(r):r()}_applyPendingSelection(){this._componentRef?.instance?._applyPendingSelection()}_forwardContentValues(e){e.datepicker=this,e.color=this.color,e._dialogLabelId=this.datepickerInput.getOverlayLabelId(),e._assignActions(this._actionsPortal,!1)}_openOverlay(){this._destroyOverlay();let e=this.touchUi,r=new vn(O_,this._viewContainerRef),i=this._overlayRef=Ei(this._injector,new vi({positionStrategy:e?this._getDialogStrategy():this._getDropdownStrategy(),hasBackdrop:!0,backdropClass:[e?"cdk-overlay-dark-backdrop":"mat-overlay-transparent-backdrop",this._backdropHarnessClass],direction:this._dir||"ltr",scrollStrategy:e?yl(this._injector):this._scrollStrategy(),panelClass:`mat-datepicker-${e?"dialog":"popup"}`,disableAnimations:this._animationsDisabled}));this._getCloseStream(i).subscribe(o=>{o&&o.preventDefault(),this.close()}),i.keydownEvents().subscribe(o=>{let a=o.keyCode;(a===38||a===40||a===37||a===39||a===33||a===34)&&o.preventDefault()}),this._componentRef=i.attach(r),this._forwardContentValues(this._componentRef.instance),e||Je(()=>{i.updatePosition()},{injector:this._injector})}_destroyOverlay(){this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=this._componentRef=null)}_getDialogStrategy(){return bl(this._injector).centerHorizontally().centerVertically()}_getDropdownStrategy(){let e=wi(this._injector,this.datepickerInput.getConnectedOverlayOrigin()).withTransformOriginOn(".mat-datepicker-content").withFlexibleDimensions(!1).withViewportMargin(8).withLockedPosition();return this._setConnectedPositions(e)}_setConnectedPositions(e){let r=this.xPosition==="end"?"end":"start",i=r==="start"?"end":"start",o=this.yPosition==="above"?"bottom":"top",a=o==="top"?"bottom":"top";return e.withPositions([{originX:r,originY:a,overlayX:r,overlayY:o},{originX:r,originY:o,overlayX:r,overlayY:a},{originX:i,originY:a,overlayX:i,overlayY:o},{originX:i,originY:o,overlayX:i,overlayY:a}])}_getCloseStream(e){let r=["ctrlKey","shiftKey","metaKey"];return Jn(e.backdropClick(),e.detachments(),e.keydownEvents().pipe(pt(i=>i.keyCode===27&&!bn(i)||this.datepickerInput&&bn(i,"altKey")&&i.keyCode===38&&r.every(o=>!bn(i,o)))))}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,inputs:{calendarHeaderComponent:"calendarHeaderComponent",startAt:"startAt",startView:"startView",color:"color",touchUi:[2,"touchUi","touchUi",ie],disabled:[2,"disabled","disabled",ie],xPosition:"xPosition",yPosition:"yPosition",restoreFocus:[2,"restoreFocus","restoreFocus",ie],dateClass:"dateClass",panelClass:"panelClass",opened:[2,"opened","opened",ie]},outputs:{yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",openedStream:"opened",closedStream:"closed"},features:[Le]})}return t})(),F_=(()=>{class t extends M_{static \u0275fac=(()=>{let e;return function(i){return(e||(e=dt(t)))(i||t)}})();static \u0275cmp=G({type:t,selectors:[["mat-datepicker"]],exportAs:["matDatepicker"],features:[Pe([N_,{provide:M_,useExisting:t}]),Fe],decls:0,vars:0,template:function(r,i){},encapsulation:2})}return t})(),Ii=class{target;targetElement;value=null;constructor(n,e){this.target=n,this.targetElement=e,this.value=this.target.value}},U0=(()=>{class t{_elementRef=f(k);_dateAdapter=f(ze,{optional:!0});_dateFormats=f(Bn,{optional:!0});_isInitialized=!1;get value(){return this._model?this._getValueFromModel(this._model.selection):this._pendingValue}set value(e){this._assignValueProgrammatically(e,!0)}_model;get disabled(){return!!this._disabled||this._parentDisabled()}set disabled(e){let r=e,i=this._elementRef.nativeElement;this._disabled!==r&&(this._disabled=r,this.stateChanges.next(void 0)),r&&this._isInitialized&&i.blur&&i.blur()}_disabled;dateChange=new E;dateInput=new E;stateChanges=new S;_onTouched=()=>{};_validatorOnChange=()=>{};_cvaOnChange=()=>{};_valueChangesSubscription=Q.EMPTY;_localeSubscription=Q.EMPTY;_pendingValue=null;_parseValidator=()=>this._lastValueValid?null:{matDatepickerParse:{text:this._elementRef.nativeElement.value}};_filterValidator=e=>{let r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value));return!r||this._matchesFilter(r)?null:{matDatepickerFilter:!0}};_minValidator=e=>{let r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),i=this._getMinDate();return!i||!r||this._dateAdapter.compareDate(i,r)<=0?null:{matDatepickerMin:{min:i,actual:r}}};_maxValidator=e=>{let r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),i=this._getMaxDate();return!i||!r||this._dateAdapter.compareDate(i,r)>=0?null:{matDatepickerMax:{max:i,actual:r}}};_getValidators(){return[this._parseValidator,this._minValidator,this._maxValidator,this._filterValidator]}_registerModel(e){this._model=e,this._valueChangesSubscription.unsubscribe(),this._pendingValue&&this._assignValue(this._pendingValue),this._valueChangesSubscription=this._model.selectionChanged.subscribe(r=>{if(this._shouldHandleChangeEvent(r)){let i=this._getValueFromModel(r.selection);this._lastValueValid=this._isValidValue(i),this._cvaOnChange(i),this._onTouched(),this._formatValue(i),this.dateInput.emit(new Ii(this,this._elementRef.nativeElement)),this.dateChange.emit(new Ii(this,this._elementRef.nativeElement))}})}_lastValueValid=!1;constructor(){this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._assignValueProgrammatically(this.value,!0)})}ngAfterViewInit(){this._isInitialized=!0}ngOnChanges(e){$0(e,this._dateAdapter)&&this.stateChanges.next(void 0)}ngOnDestroy(){this._valueChangesSubscription.unsubscribe(),this._localeSubscription.unsubscribe(),this.stateChanges.complete()}registerOnValidatorChange(e){this._validatorOnChange=e}validate(e){return this._validator?this._validator(e):null}writeValue(e){this._assignValueProgrammatically(e,e!==this.value)}registerOnChange(e){this._cvaOnChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_onKeydown(e){let r=["ctrlKey","shiftKey","metaKey"];bn(e,"altKey")&&e.keyCode===40&&r.every(o=>!bn(e,o))&&!this._elementRef.nativeElement.readOnly&&(this._openPopup(),e.preventDefault())}_onInput(e){let r=e.target.value,i=this._lastValueValid,o=this._dateAdapter.parse(r,this._dateFormats.parse.dateInput);this._lastValueValid=this._isValidValue(o),o=this._dateAdapter.getValidDateOrNull(o);let a=!this._dateAdapter.sameDate(o,this.value);!o||a?this._cvaOnChange(o):r&&!this.value&&this._cvaOnChange(o),!a&&i!==this._lastValueValid&&this._validatorOnChange(),a&&(this._assignValue(o),this.dateInput.emit(new Ii(this,this._elementRef.nativeElement)))}_onChange(){this.dateChange.emit(new Ii(this,this._elementRef.nativeElement))}_onBlur(){this.value&&this._formatValue(this.value),this._onTouched()}_formatValue(e){this._elementRef.nativeElement.value=e!=null?this._dateAdapter.format(e,this._dateFormats.display.dateInput):""}_assignValue(e){this._model?(this._assignValueToModel(e),this._pendingValue=null):this._pendingValue=e}_isValidValue(e){return!e||this._dateAdapter.isValid(e)}_parentDisabled(){return!1}_assignValueProgrammatically(e,r){e=this._dateAdapter.deserialize(e),this._lastValueValid=this._isValidValue(e),e=this._dateAdapter.getValidDateOrNull(e),this._assignValue(e),r&&this._formatValue(e)}_matchesFilter(e){let r=this._getDateFilter();return!r||r(e)}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,inputs:{value:"value",disabled:[2,"disabled","disabled",ie]},outputs:{dateChange:"dateChange",dateInput:"dateInput"},features:[Le]})}return t})();function $0(t,n){let e=Object.keys(t);for(let r of e){let{previousValue:i,currentValue:o}=t[r];if(n.isDateInstance(i)&&n.isDateInstance(o)){if(!n.sameDate(i,o))return!0}else return!0}return!1}var G0={provide:zo,useExisting:it(()=>Ul),multi:!0},W0={provide:Uo,useExisting:it(()=>Ul),multi:!0},Ul=(()=>{class t extends U0{_formField=f(Wo,{optional:!0});_closedSubscription=Q.EMPTY;_openedSubscription=Q.EMPTY;set matDatepicker(e){e&&(this._datepicker=e,this._ariaOwns.set(e.opened?e.id:null),this._closedSubscription=e.closedStream.subscribe(()=>{this._onTouched(),this._ariaOwns.set(null)}),this._openedSubscription=e.openedStream.subscribe(()=>{this._ariaOwns.set(e.id)}),this._registerModel(e.registerInput(this)))}_datepicker;_ariaOwns=F(null);get min(){return this._min}set min(e){let r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(r,this._min)||(this._min=r,this._validatorOnChange())}_min=null;get max(){return this._max}set max(e){let r=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(r,this._max)||(this._max=r,this._validatorOnChange())}_max=null;get dateFilter(){return this._dateFilter}set dateFilter(e){let r=this._matchesFilter(this.value);this._dateFilter=e,this._matchesFilter(this.value)!==r&&this._validatorOnChange()}_dateFilter;_validator=null;constructor(){super(),this._validator=Er.compose(super._getValidators())}getConnectedOverlayOrigin(){return this._formField?this._formField.getConnectedOverlayOrigin():this._elementRef}getOverlayLabelId(){return this._formField?this._formField.getLabelId():this._elementRef.nativeElement.getAttribute("aria-labelledby")}getThemePalette(){return this._formField?this._formField.color:void 0}getStartValue(){return this.value}ngOnDestroy(){super.ngOnDestroy(),this._closedSubscription.unsubscribe(),this._openedSubscription.unsubscribe()}_openPopup(){this._datepicker&&this._datepicker.open()}_getValueFromModel(e){return e}_assignValueToModel(e){this._model&&this._model.updateSelection(e,this)}_getMinDate(){return this._min}_getMaxDate(){return this._max}_getDateFilter(){return this._dateFilter}_shouldHandleChangeEvent(e){return e.source!==this}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["input","matDatepicker",""]],hostAttrs:[1,"mat-datepicker-input"],hostVars:6,hostBindings:function(r,i){r&1&&ee("input",function(a){return i._onInput(a)})("change",function(){return i._onChange()})("blur",function(){return i._onBlur()})("keydown",function(a){return i._onKeydown(a)}),r&2&&(yt("disabled",i.disabled),he("aria-haspopup",i._datepicker?"dialog":null)("aria-owns",i._ariaOwns())("min",i.min?i._dateAdapter.toIso8601(i.min):null)("max",i.max?i._dateAdapter.toIso8601(i.max):null)("data-mat-calendar",i._datepicker?i._datepicker.id:null))},inputs:{matDatepicker:"matDatepicker",min:"min",max:"max",dateFilter:[0,"matDatepickerFilter","dateFilter"]},exportAs:["matDatepickerInput"],features:[Pe([G0,W0,{provide:Ol,useExisting:t}]),Fe]})}return t})(),q0=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["","matDatepickerToggleIcon",""]]})}return t})(),qf=(()=>{class t{_intl=f(Ti);_changeDetectorRef=f(Te);_stateChanges=Q.EMPTY;datepicker;tabIndex=null;ariaLabel;get disabled(){return this._disabled===void 0&&this.datepicker?this.datepicker.disabled:!!this._disabled}set disabled(e){this._disabled=e}_disabled;disableRipple=!1;_customIcon;_button;constructor(){let e=f(new ci("tabindex"),{optional:!0}),r=Number(e);this.tabIndex=r||r===0?r:null}ngOnChanges(e){e.datepicker&&this._watchStateChanges()}ngOnDestroy(){this._stateChanges.unsubscribe()}ngAfterContentInit(){this._watchStateChanges()}_open(e){this.datepicker&&!this.disabled&&(this.datepicker.open(),e.stopPropagation())}_watchStateChanges(){let e=this.datepicker?this.datepicker.stateChanges:Xt(),r=this.datepicker&&this.datepicker.datepickerInput?this.datepicker.datepickerInput.stateChanges:Xt(),i=this.datepicker?Jn(this.datepicker.openedStream,this.datepicker.closedStream):Xt();this._stateChanges.unsubscribe(),this._stateChanges=Jn(this._intl.changes,e,r,i).subscribe(()=>this._changeDetectorRef.markForCheck())}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["button"],r=[[["","matDatepickerToggleIcon",""]]],i=["[matDatepickerToggleIcon]"];function o(a,s){a&1&&(fr(),v(0,"svg",2),Me(1,"path",3),D())}return G({type:t,selectors:[["mat-datepicker-toggle"]],contentQueries:function(s,l,d){if(s&1&&Pn(d,q0,5),s&2){let c;te(c=ne())&&(l._customIcon=c.first)}},viewQuery:function(s,l){if(s&1&&Ye(e,5),s&2){let d;te(d=ne())&&(l._button=d.first)}},hostAttrs:[1,"mat-datepicker-toggle"],hostVars:8,hostBindings:function(s,l){s&1&&ee("click",function(c){return l._open(c)}),s&2&&(he("tabindex",null)("data-mat-calendar",l.datepicker?l.datepicker.id:null),q("mat-datepicker-toggle-active",l.datepicker&&l.datepicker.opened)("mat-accent",l.datepicker&&l.datepicker.color==="accent")("mat-warn",l.datepicker&&l.datepicker.color==="warn"))},inputs:{datepicker:[0,"for","datepicker"],tabIndex:"tabIndex",ariaLabel:[0,"aria-label","ariaLabel"],disabled:[2,"disabled","disabled",ie],disableRipple:"disableRipple"},exportAs:["matDatepickerToggle"],features:[Le],ngContentSelectors:i,decls:4,vars:7,consts:[["button",""],["matIconButton","","type","button",3,"tabIndex","disabled","disableRipple"],["viewBox","0 0 24 24","width","24px","height","24px","fill","currentColor","focusable","false","aria-hidden","true",1,"mat-datepicker-toggle-default-icon"],["d","M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"]],template:function(s,l){s&1&&(et(r),v(0,"button",1,0),ae(2,o,2,0,"svg",2),fe(3),D()),s&2&&(re("tabIndex",l.disabled?-1:l.tabIndex)("disabled",l.disabled)("disableRipple",l.disableRipple),he("aria-haspopup",l.datepicker?"dialog":null)("aria-label",l.ariaLabel||l._intl.openCalendarLabel)("aria-expanded",l.datepicker?l.datepicker.opened:null),y(2),se(l._customIcon?-1:2))},dependencies:[xf],styles:[`.mat-datepicker-toggle {
  pointer-events: auto;
  color: var(--%NS%mat-datepicker-toggle-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-datepicker-toggle button {
  color: inherit;
}

.mat-datepicker-toggle-active {
  color: var(--%NS%mat-datepicker-toggle-active-state-icon-color, var(--%NS%mat-sys-primary));
}

@media (forced-colors: active) {
  .mat-datepicker-toggle-default-icon {
    color: CanvasText;
  }
}
`],encapsulation:2})})()}return t})();var P_=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({providers:[Ti],imports:[wf,O_,qf,R_,Vt,cl]})}return t})();var Xo=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({imports:[Ll,Vt]})}return t})();var K0=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=G({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})(),Q0={passive:!0},L_=(()=>{class t{_platform=f(oe);_ngZone=f(x);_renderer=f(Oe).createRenderer(null,null);_styleLoader=f(ke);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return Qn;this._styleLoader.load(K0);let r=bt(e),i=this._monitoredElements.get(r);if(i)return i.subject;let o=new S,a="cdk-text-field-autofilled",s=d=>{d.animationName==="cdk-text-field-autofill-start"&&!r.classList.contains(a)?(r.classList.add(a),this._ngZone.run(()=>o.next({target:d.target,isAutofilled:!0}))):d.animationName==="cdk-text-field-autofill-end"&&r.classList.contains(a)&&(r.classList.remove(a),this._ngZone.run(()=>o.next({target:d.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(r.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(r,"animationstart",s,Q0)));return this._monitoredElements.set(r,{subject:o,unlisten:l}),o}stopMonitoring(e){let r=bt(e),i=this._monitoredElements.get(r);i&&(i.unlisten(),i.subject.complete(),r.classList.remove("cdk-text-field-autofill-monitored"),r.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(r))}ngOnDestroy(){this._monitoredElements.forEach((e,r)=>this.stopMonitoring(r))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var V_=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({})}return t})();var X0=["button","checkbox","file","hidden","image","radio","range","reset","submit"],J0=new b("MAT_INPUT_CONFIG"),B_=(()=>{class t{_elementRef=f(k);_platform=f(oe);ngControl=f(Ho,{optional:!0,self:!0});_autofillMonitor=f(L_);_ngZone=f(x);_formField=f(Wo,{optional:!0});_renderer=f(ye);_uid=f(Ke).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=f(J0,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new S;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=_n(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Er.required)??!1}set required(e){this._required=_n(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&lf().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=_n(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>lf().has(e));constructor(){let e=f(kl,{optional:!0}),r=f(Rl,{optional:!0}),i=f(Vy),o=f(Ol,{optional:!0,self:!0}),a=f(p_,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?$t(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new ll(i,a||this.ngControl,r,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&dn(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let r=this._elementRef.nativeElement;r.type==="number"?(r.type="text",r.setSelectionRange(0,0),r.type="number"):r.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let r=this._elementRef.nativeElement;this._previousPlaceholder=e,e?r.setAttribute("placeholder",e):r.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){X0.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,r=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&r&&r.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let r=this._elementRef.nativeElement;e.length?r.setAttribute("aria-describedby",e.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let r=e.target;!r.value&&r.selectionStart===0&&r.selectionEnd===0&&(r.setSelectionRange(1,1),r.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(r,i){r&1&&ee("focus",function(){return i._focusChanged(!0)})("blur",function(){return i._focusChanged(!1)})("input",function(){return i._onInput()}),r&2&&(yt("id",i.id)("disabled",i.disabled&&!i.disabledInteractive)("required",i.required),he("name",i.name||null)("readonly",i._getReadonlyAttribute())("aria-disabled",i.disabled&&i.disabledInteractive?"true":null)("aria-invalid",i.empty&&i.required?null:i.errorState)("aria-required",i.required)("id",i.id),q("mat-input-server",i._isServer)("mat-mdc-form-field-textarea-control",i._isInFormField&&i._isTextarea)("mat-mdc-form-field-input-control",i._isInFormField)("mat-mdc-input-disabled-interactive",i.disabledInteractive)("mdc-text-field__input",i._isInFormField)("mat-mdc-native-select-inline",i._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",ie]},exportAs:["matInput"],features:[Pe([{provide:Pl,useExisting:t}]),Le]})}return t})(),j_=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({imports:[Xo,Xo,V_,Vt]})}return t})();var Yf=(()=>{class t{_listeners=[];notify(e,r){for(let i of this._listeners)i(e,r)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(r=>e!==r)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(r){return new(r||t)};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var $l=class{source;value;constructor(n,e){this.source=n,this.value=e}},tI={provide:zo,useExisting:it(()=>Zf),multi:!0},H_=new b("MatRadioGroup"),nI=new b("mat-radio-default-options",{providedIn:"root",factory:()=>({color:"accent",disabledInteractive:!1})}),Zf=(()=>{class t{_changeDetector=f(Te);_value=null;_name=f(Ke).getId("mat-radio-group-");_selected=null;_isInitialized=!1;_labelPosition="after";_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new E;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e==="before"?"before":"after",this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(r=>{r.checked=this.value===r.value,r.checked&&(this._selected=r)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new $l(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static \u0275fac=function(r){return new(r||t)};static \u0275dir=O({type:t,selectors:[["mat-radio-group"]],contentQueries:function(r,i,o){if(r&1&&Pn(o,Gl,5),r&2){let a;te(a=ne())&&(i._radios=a)}},hostAttrs:["role","radiogroup",1,"mat-mdc-radio-group"],inputs:{color:"color",name:"name",labelPosition:"labelPosition",value:"value",selected:"selected",disabled:[2,"disabled","disabled",ie],required:[2,"required","required",ie],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ie]},outputs:{change:"change"},exportAs:["matRadioGroup"],features:[Pe([tI,{provide:H_,useExisting:t}])]})}return t})(),Gl=(()=>{class t{_elementRef=f(k);_changeDetector=f(Te);_focusMonitor=f(jn);_radioDispatcher=f(Yf);_defaultOptions=f(nI,{optional:!0});_ngZone=f(x);_renderer=f(ye);_uniqueId=f(Ke).getId("mat-radio-");_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||"after"}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||"accent"}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new E;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=tt();_injector=f(j);constructor(){f(ke).load(hi);let e=f(H_,{optional:!0}),r=f(new ci("tabindex"),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,r&&(this.tabIndex=_o(r,0))}focus(e,r){r?this._focusMonitor.focusVia(this._inputElement,r,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,r)=>{e!==this.id&&r===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,"click",this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new $l(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let r=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),r&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,r;if(!e||!e.selected||this.disabled?r=this.tabIndex:r=e.selected===this?this.tabIndex:-1,r!==this._previousTabIndex){let i=this._inputElement?.nativeElement;i&&(i.setAttribute("tabindex",r+""),this._previousTabIndex=r,Je(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===i&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===i&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=(function(){let e=["input"],r=["formField"];return G({type:t,selectors:[["mat-radio-button"]],viewQuery:function(a,s){if(a&1&&Ye(e,5)(r,7,k),a&2){let l;te(l=ne())&&(s._inputElement=l.first),te(l=ne())&&(s._rippleTrigger=l.first)}},hostAttrs:[1,"mat-mdc-radio-button"],hostVars:19,hostBindings:function(a,s){a&1&&ee("focus",function(){return s._inputElement.nativeElement.focus()}),a&2&&(he("id",s.id)("tabindex",null)("aria-label",null)("aria-labelledby",null)("aria-describedby",null),q("mat-primary",s.color==="primary")("mat-accent",s.color==="accent")("mat-warn",s.color==="warn")("mat-mdc-radio-checked",s.checked)("mat-mdc-radio-disabled",s.disabled)("mat-mdc-radio-disabled-interactive",s.disabledInteractive)("_mat-animation-noopable",s._noopAnimations))},inputs:{id:"id",name:"name",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],disableRipple:[2,"disableRipple","disableRipple",ie],tabIndex:[2,"tabIndex","tabIndex",o=>o==null?0:_o(o)],checked:[2,"checked","checked",ie],value:"value",labelPosition:"labelPosition",disabled:[2,"disabled","disabled",ie],required:[2,"required","required",ie],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",ie]},outputs:{change:"change"},exportAs:["matRadioButton"],ngContentSelectors:["*"],decls:13,vars:17,consts:[["formField",""],["input",""],["mat-internal-form-field","",3,"labelPosition","for"],[1,"mdc-radio"],[1,"mat-mdc-radio-touch-target"],["type","radio","aria-invalid","false",1,"mdc-radio__native-control",3,"change","id","checked","disabled","required"],["aria-hidden","true",1,"mdc-radio__background"],[1,"mdc-radio__outer-circle"],[1,"mdc-radio__inner-circle"],["mat-ripple","","aria-hidden","true",1,"mat-radio-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-ripple-element","mat-radio-persistent-ripple"],[1,"mat-internal-form-field-label","mdc-label"]],template:function(a,s){a&1&&(et(),v(0,"label",2,0)(2,"span",3),Me(3,"span",4),v(4,"input",5,1),ee("change",function(d){return s._onInputInteraction(d)}),D(),v(6,"span",6),Me(7,"span",7)(8,"span",8),D(),v(9,"span",9),Me(10,"span",10),D()(),v(11,"span",11),fe(12),D()()),a&2&&(re("labelPosition",s.labelPosition)("for",s.inputId),y(2),q("mdc-radio--disabled",s.disabled),y(2),re("id",s.inputId)("checked",s.checked)("disabled",s.disabled&&!s.disabledInteractive)("required",s.required),he("name",s.name)("value",s.value)("aria-label",s.ariaLabel)("aria-labelledby",s.ariaLabelledby)("aria-describedby",s.ariaDescribedby)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),y(5),re("matRippleTrigger",s._rippleTrigger.nativeElement)("matRippleDisabled",s._isRippleDisabled())("matRippleCentered",!0))},dependencies:[cb,mb],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return t})(),z_=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=_e({type:t});static \u0275inj=ge({imports:[Gl,Vt]})}return t})();var $_=["Day First","Month First","Year First"];function iI(t,n){let e=t.getDate(),r=t.getMonth()+1,i=Math.floor(t.getFullYear()/100),o=t.getFullYear()%100;switch(n){case"Day First":return[e,r,i,o];case"Month First":return[r,e,i,o];case"Year First":return[i,o,r,e]}}function oI(t,n,e,r){let i=[],o=Math.min(t+n,n+r);for(let a=0;a<=e+r;a++)for(let s=0;s<=o;s++){let l=[e+r-a,-n-r+a+2*s,t+2*n+r-a-2*s,t+n-s,n+r-s,-n+e+s,n+e+r-a-s,-n+a+s,t+n+r-a-s,-r+a+s];if(l.some(p=>p<0))continue;let d=[a,s,...l].filter(p=>p===0).length,c=[t,n,e,r],u=0;c.includes(a)&&u++,(c.includes(s)||s===a)&&u++;let m=[...c,a,s];l.forEach((p,h)=>{(m.includes(p)||l.includes(p,h+1))&&u++}),i.push({cells:[t,n,e,r,a,l[0],l[1],l[2],s,l[3],l[4],l[5],l[6],l[7],l[8],l[9]],special:2*s===t+n-e+r,zeros:d,repetition:u})}return i}function aI(t,n){return Number(n.special)-Number(t.special)||t.repetition-n.repetition||t.zeros-n.zeros}var U_=t=>t.repetition===0&&t.zeros===0;function G_(t,n){let e=iI(t,n),r=oI(...e),i=r.filter(u=>u.special),o=(u,m)=>u.reduce((p,h)=>Math.min(p,h[m]),16),a=o(r,"repetition"),s=o(r.filter(u=>u.repetition===a),"zeros"),l=o(i,"repetition"),d=o(i.filter(u=>u.repetition===l),"zeros"),c=r.filter(u=>u.repetition===a&&u.zeros===s||u.special&&u.repetition===0&&u.zeros===d).sort(aI);return{topRow:e,magicSum:e[0]+e[1]+e[2]+e[3],squares:c,superMagic:c.filter(u=>u.special),magic:c.filter(u=>!u.special),minRepetition:a,minZeros:s,cleanCount:c.filter(U_).length,cleanSuperCount:c.filter(u=>u.special&&U_(u)).length,topRowRepeats:new Set(e).size<e.length,topRowHasZero:e.includes(0)}}var sI=(t,n)=>n.title,lI=(t,n)=>n.cells.join();function dI(t,n){if(t&1&&(v(0,"mat-radio-button",6),Y(1),D()),t&2){let e=n.$implicit;re("value",e),y(),st(e)}}function cI(t,n){if(t&1&&Y(0),t&2){let e=z();lt(" No Magical Squares, However Got with Repetitions (",e.minRepetition,"). ")}}function uI(t,n){if(t&1&&Y(0),t&2){let e=z();lt(" No Magical Squares, However Got with Zeros (",e.minZeros,"). ")}}function fI(t,n){if(t&1&&Y(0),t&2){let e=z();zs(" You have ",e.cleanCount," Magical ",e.cleanCount===1?"Square":"Squares",", including ",e.cleanSuperCount," Super Magical ",e.cleanSuperCount===1?"Square":"Squares",". ")}}function pI(t,n){if(t&1&&Y(0),t&2){let e=z();Hs(" You have ",e.cleanCount," Magical ",e.cleanCount===1?"Square":"Squares",". The Super Magical Squares shown (",e.superMagic.length,") contain zeros. ")}}function mI(t,n){if(t&1&&Y(0),t&2){let e=z();Ln(" You have ",e.cleanCount," Magical ",e.cleanCount===1?"Square":"Squares"," and no Super Magical Squares. ")}}function hI(t,n){t&1&&(v(0,"span",9),Y(1,"This date repeats a number in its top row, so every square repeats it."),D())}function gI(t,n){t&1&&(v(0,"span",9),Y(1,"This date puts a 0 in the top row, so every square contains it."),D())}function yI(t,n){if(t&1&&(v(0,"p",7),ae(1,cI,1,1)(2,uI,1,1)(3,fI,1,4)(4,pI,1,3)(5,mI,1,2),v(6,"span",9),Y(7),D(),ae(8,hI,2,0,"span",9),ae(9,gI,2,0,"span",9),D()),t&2){let e=n;y(),se(e.minRepetition>0?1:e.minZeros>0?2:e.cleanSuperCount>0?3:e.superMagic.length>0?4:5),y(6),lt("Every row, column and diagonal adds up to ",e.magicSum,"."),y(),se(e.topRowRepeats?8:-1),y(),se(e.topRowHasZero?9:-1)}}function bI(t,n){t&1&&(v(0,"p",8),Y(1," Enter a birth date to see its magic squares. Type it like December 27, 2026, or pick it from the calendar. "),D())}function _I(t,n){if(t&1&&(v(0,"span"),Y(1),D()),t&2){let e=n.$implicit,r=n.$index,i=z(3);hn("background",i.cellColors[r]),y(),st(e)}}function vI(t,n){if(t&1&&(v(0,"p",14),Y(1),D()),t&2){let e=z().$implicit;y(),lt("Zero (",e.zeros,") Filled")}}function DI(t,n){if(t&1&&(v(0,"p",14),Y(1),D()),t&2){let e=z().$implicit;y(),lt("Repeated Numbers (",e.repetition,")")}}function CI(t,n){if(t&1&&(v(0,"article",11)(1,"div",12),Yt(2,_I,2,3,"span",13,Au),D(),ae(4,vI,2,1,"p",14),ae(5,DI,2,1,"p",14),D()),t&2){let e=n.$implicit;y(2),Zt(e.cells),y(2),se(e.zeros>0?4:-1),y(),se(e.repetition>0?5:-1)}}function wI(t,n){if(t&1&&(v(0,"section")(1,"h2"),Y(2),D(),v(3,"div",10),Yt(4,CI,6,2,"article",11,lI),D()()),t&2){let e=n.$implicit;y(2),Ln("",e.title," (",e.squares.length,")"),y(2),Zt(e.squares)}}var EI=["lightblue","lightgreen","lightpink","#DDBDF1","lightgreen","lightblue","#DDBDF1","lightpink","lightpink","#DDBDF1","lightblue","lightgreen","#DDBDF1","lightpink","lightgreen","lightblue"],Wl=class t{orders=$_;cellColors=EI;date=F(new Date);order=F("Day First");result=Ze(()=>{let n=this.date();return n?G_(n,this.order()):null});groups=Ze(()=>[{title:"Super Magical Squares",squares:this.result()?.superMagic??[]},{title:"Magical Squares",squares:this.result()?.magic??[]}].filter(n=>n.squares.length>0));dateChanged(n){this.date.set(n)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=G({type:t,selectors:[["app-root"]],decls:18,vars:5,consts:[["picker",""],[1,"controls"],["matInput","","required","",3,"dateChange","matDatepicker","value"],["matIconSuffix","",3,"for"],["touchUi",""],["aria-label","Order of the date in the top row",3,"change","value"],[3,"value"],["aria-live","polite",1,"summary"],["role","alert",1,"summary"],[1,"sum"],[1,"squares"],[1,"square"],[1,"cells"],[3,"background"],[1,"note"]],template:function(e,r){if(e&1&&(v(0,"main")(1,"h1"),Y(2,"Birth Date Magic Square"),D(),v(3,"div",1)(4,"mat-form-field")(5,"mat-label"),Y(6,"Choose your Birth date"),D(),v(7,"input",2),ee("dateChange",function(o){return r.dateChanged(o.value)}),D(),Me(8,"mat-datepicker-toggle",3)(9,"mat-datepicker",4,0),D(),v(11,"mat-radio-group",5),ee("change",function(o){return r.order.set(o.value)}),Yt(12,dI,2,2,"mat-radio-button",6,Tu),D()(),ae(14,yI,10,4,"p",7)(15,bI,2,0,"p",8),Yt(16,wI,6,2,"section",null,sI),D()),e&2){let i,o=si(10);y(7),re("matDatepicker",o)("value",r.date()),y(),re("for",o),y(3),re("value",r.order()),y(),Zt(r.orders),y(2),se((i=r.result())?14:15,i),y(2),Zt(r.groups())}},dependencies:[P_,F_,Ul,qf,Xo,Ll,Go,Pf,j_,B_,z_,Zf,Gl],styles:["main[_ngcontent-%COMP%]{max-width:960px;margin:0 auto;padding:16px}h1[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-small);margin:8px 0 16px}h2[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:24px 0 12px}.controls[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px}mat-form-field[_ngcontent-%COMP%]{width:280px;max-width:100%}.summary[_ngcontent-%COMP%]{margin:8px 0 0;padding:20px 16px;background:#03dac5;color:#000;text-align:center;font:var(--%NS%mat-sys-body-large)}.sum[_ngcontent-%COMP%]{display:block;margin-top:4px;font:var(--%NS%mat-sys-body-medium)}.squares[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:20px}.cells[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr)}.cells[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:grid;place-items:center;height:36px;color:#000;font-variant-numeric:tabular-nums}.note[_ngcontent-%COMP%]{margin:4px 0 0;text-align:center;font:var(--%NS%mat-sys-body-small)}"]})};Zu(Wl,gb).catch(t=>console.error(t));
