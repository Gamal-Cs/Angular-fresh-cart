import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const catchErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const toaster = inject(ToastrService);

  return next(req).pipe(
    catchError((error) => {
      console.error('HTTP Error occurred:', error);

      // Handle different error types
      if (error.status === 0) {
        console.error('Connection issue - check network/CORS/server status');
        toaster.error('Network error. Please check your connection.', 'Error');
      } else if (error.status === 404) {
        toaster.error('Resource not found', 'Error');
      } else if (error.status === 500) {
        toaster.error('Server error. Please try again later.', 'Error');
      } else {
        toaster.error(error.error.message || 'An error occurred', 'Error');
      }

      return throwError(() => error);
    })
  );
};

/*
auth.ts:25 Invalid token
debug_node.mjs:18274 Angular is running in development mode.
auth.ts:25 Invalid token
validation-messages.ts:13 
validation-messages.ts:13 
content.js:812 CSS Inspector content script initialized
content.js:1640 CSS Inspector: Starting color palette preload...
content.js:1733 CSS Inspector: Styles ready, test color: rgb(0, 0, 0)
content.js:61 ColorScanner: Starting scan of 86 elements
content.js:73 ColorScanner: Using chunk size 50 for 86 elements
content.js:190 ColorScanner: Element 1 (HTML) found 9 colors: (9) ['#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000']
content.js:190 ColorScanner: Element 2 (BODY) found 9 colors: (9) ['#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000']
content.js:190 ColorScanner: Element 3 (APP-ROOT) found 9 colors: (9) ['#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000']
content.js:190 ColorScanner: Element 4 (NAV) found 10 colors: (10) ['#000000', '#f0f3f2', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000']
content.js:190 ColorScanner: Element 5 (DIV) found 9 colors: (9) ['#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000', '#000000']
content.js:128 ColorScanner: Scan completed. ColorMap size: 12, Final colors: 6
content.js:690 ColorScanner: Scan completed with stats: {duration: '854.50ms', totalElements: 86, scannedElements: 56, uniqueColors: 6, elementsPerSecond: 66, …}
content.js:1676 CSS Inspector: Color palette preloaded successfully - 6 colors found
login.ts:36 FormGroup {_pendingDirty: false, _hasOwnPendingAsyncValidator: null, _pendingTouched: false, _updateOn: undefined, _onCollectionChange: ƒ, …}
catch-error-interceptor.ts:11 HTTP Error occurred: HttpErrorResponse {headers: _HttpHeaders, status: 0, statusText: 'Unknown Error', url: null, ok: false, …}error: TypeError: Cannot read properties of null (reading 'length')
    at _HttpHeaders.applyUpdate (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:242:19)
    at http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:215:50
    at Array.forEach (<anonymous>)
    at _HttpHeaders.init (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:215:25)
    at _HttpHeaders.forEach (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:290:10)
    at _FetchBackend.createRequestInit (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:1533:17)
    at _FetchBackend.<anonymous> (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:1381:25)
    at Generator.next (<anonymous>)
    at http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-WDMUDEB6.js?v=0213c632:49:61
    at new ZoneAwarePromise (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/zone__js.js?v=0213c632:2171:23)headers: _HttpHeaders {headers: Map(0), normalizedNames: Map(0), lazyInit: undefined, lazyUpdate: null}message: "Http failure response for (unknown url): undefined undefined"name: "HttpErrorResponse"ok: falseredirected: undefinedstatus: 0statusText: "Unknown Error"type: undefinedurl: null[[Prototype]]: HttpResponseBase
(anonymous) @ catch-error-interceptor.ts:11
(anonymous) @ catchError.js:10
OperatorSubscriber2._this._error @ OperatorSubscriber.js:25
Subscriber2.error @ Subscriber.js:43
(anonymous) @ module.mjs:1755
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
(anonymous) @ zone.js:2537
invokeTask @ zone.js:431
(anonymous) @ debug_node.mjs:7516
onInvokeTask @ debug_node.mjs:7516
invokeTask @ zone.js:430
onInvokeTask @ debug_node.mjs:7841
invokeTask @ zone.js:430
runTask @ zone.js:161
drainMicroTaskQueue @ zone.js:612
invokeTask @ zone.js:519
invokeTask @ zone.js:1141
globalCallback @ zone.js:1172
globalZoneAwareCallback @ zone.js:1205
Zone - Promise.then
onScheduleTask @ debug_node.mjs:7510
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleMicroTask @ zone.js:227
scheduleResolveOrReject @ zone.js:2527
then @ zone.js:2732
(anonymous) @ module.mjs:1755
Observable2._trySubscribe @ Observable.js:38
(anonymous) @ Observable.js:32
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ catchError.js:9
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ finalize.js:5
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ finalize.js:5
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
doInnerSub @ mergeInternals.js:19
outerNext @ mergeInternals.js:14
OperatorSubscriber2._this._next @ OperatorSubscriber.js:15
Subscriber2.next @ Subscriber.js:34
(anonymous) @ innerFrom.js:51
Observable2._trySubscribe @ Observable.js:38
(anonymous) @ Observable.js:32
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
mergeInternals @ mergeInternals.js:53
(anonymous) @ mergeMap.js:14
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ filter.js:6
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ map.js:6
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
sendData @ login.ts:37
Login_Template_form_ngSubmit_4_listener @ login.html:5
executeListenerWithErrorHandling @ debug_node.mjs:14112
wrapListenerIn_markDirtyAndPreventDefault @ debug_node.mjs:14095
ConsumerObserver2.next @ Subscriber.js:96
Subscriber2._next @ Subscriber.js:63
Subscriber2.next @ Subscriber.js:34
(anonymous) @ Subject.js:41
errorContext @ errorContext.js:19
Subject2.next @ Subject.js:31
emit @ debug_node.mjs:7386
onSubmit @ forms.mjs:5683
FormGroupDirective_submit_HostBindingHandler @ forms.mjs:5777
executeListenerWithErrorHandling @ debug_node.mjs:14112
wrapListenerIn_markDirtyAndPreventDefault @ debug_node.mjs:14095
(anonymous) @ dom_renderer.mjs:746
invokeTask @ zone.js:431
(anonymous) @ debug_node.mjs:7516
onInvokeTask @ debug_node.mjs:7516
invokeTask @ zone.js:430
onInvokeTask @ debug_node.mjs:7841
invokeTask @ zone.js:430
runTask @ zone.js:161
invokeTask @ zone.js:515
invokeTask @ zone.js:1141
globalCallback @ zone.js:1172
globalZoneAwareCallback @ zone.js:1205
Zone - HTMLFormElement.addEventListener:submit
onScheduleTask @ debug_node.mjs:7510
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleEventTask @ zone.js:233
(anonymous) @ zone.js:1498
addEventListener @ dom_renderer.mjs:40
addEventListener @ dom_renderer.mjs:112
listen @ dom_renderer.mjs:728
listen @ browser.mjs:3425
listenToDomEvent @ debug_node.mjs:14179
listenerInternal @ debug_node.mjs:25656
ɵɵlistener @ debug_node.mjs:25594
FormGroupDirective_HostBindings @ forms.mjs:5776
invokeHostBindingsInCreationMode @ debug_node.mjs:9337
invokeDirectivesHostBindings @ debug_node.mjs:9320
createDirectivesInstances @ debug_node.mjs:9072
ɵɵelementStart @ debug_node.mjs:23396
Login_Template @ login.html:5
executeTemplate @ debug_node.mjs:9056
renderView @ debug_node.mjs:9678
renderComponent @ debug_node.mjs:9623
renderChildComponents @ debug_node.mjs:9726
renderView @ debug_node.mjs:9706
create @ debug_node.mjs:14630
createComponent @ debug_node.mjs:15004
activateWith @ router2.mjs:2787
initializeOutletWithName @ router2.mjs:2721
ngOnInit @ router2.mjs:2705
callHookInternal @ debug_node.mjs:860
callHook @ debug_node.mjs:887
callHooks @ debug_node.mjs:841
executeInitAndCheckHooks @ debug_node.mjs:791
refreshView @ debug_node.mjs:10107
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInComponent @ debug_node.mjs:10260
detectChangesInChildComponents @ debug_node.mjs:10338
refreshView @ debug_node.mjs:10147
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInEmbeddedViews @ debug_node.mjs:10229
refreshView @ debug_node.mjs:10121
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInComponent @ debug_node.mjs:10260
detectChangesInChildComponents @ debug_node.mjs:10338
refreshView @ debug_node.mjs:10147
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewWhileDirty @ debug_node.mjs:10001
detectChangesInternal @ debug_node.mjs:9989
synchronizeOnce @ debug_node.mjs:20631
synchronize @ debug_node.mjs:20590
tickImpl @ debug_node.mjs:20563
_tick @ debug_node.mjs:20552
(anonymous) @ debug_node.mjs:30742
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
run @ debug_node.mjs:7700
next @ debug_node.mjs:30739
ConsumerObserver2.next @ Subscriber.js:96
Subscriber2._next @ Subscriber.js:63
Subscriber2.next @ Subscriber.js:34
(anonymous) @ Subject.js:41
errorContext @ errorContext.js:19
Subject2.next @ Subject.js:31
emit @ debug_node.mjs:7386
checkStable @ debug_node.mjs:7768
onHasTask @ debug_node.mjs:7882
hasTask @ zone.js:451
_updateTaskCount @ zone.js:471
_updateTaskCount @ zone.js:266
runTask @ zone.js:179
drainMicroTaskQueue @ zone.js:612
Promise.then
nativeScheduleMicroTask @ zone.js:588
scheduleMicroTask @ zone.js:599
scheduleTask @ zone.js:420
onScheduleTask @ debug_node.mjs:7511
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleMicroTask @ zone.js:227
scheduleResolveOrReject @ zone.js:2527
then @ zone.js:2732
runInitializers @ debug_node.mjs:20175
(anonymous) @ core.mjs:939
_callAndReportToErrorHandler @ core.mjs:1002
(anonymous) @ core.mjs:935
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
run @ debug_node.mjs:7700
bootstrap @ core.mjs:894
internalCreateApplication @ core.mjs:2656
bootstrapApplication @ browser.mjs:411
(anonymous) @ main.ts:5
catch-error-interceptor.ts:15 Connection issue - check network/CORS/server status
(anonymous) @ catch-error-interceptor.ts:15
(anonymous) @ catchError.js:10
OperatorSubscriber2._this._error @ OperatorSubscriber.js:25
Subscriber2.error @ Subscriber.js:43
(anonymous) @ module.mjs:1755
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
(anonymous) @ zone.js:2537
invokeTask @ zone.js:431
(anonymous) @ debug_node.mjs:7516
onInvokeTask @ debug_node.mjs:7516
invokeTask @ zone.js:430
onInvokeTask @ debug_node.mjs:7841
invokeTask @ zone.js:430
runTask @ zone.js:161
drainMicroTaskQueue @ zone.js:612
invokeTask @ zone.js:519
invokeTask @ zone.js:1141
globalCallback @ zone.js:1172
globalZoneAwareCallback @ zone.js:1205
Zone - Promise.then
onScheduleTask @ debug_node.mjs:7510
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleMicroTask @ zone.js:227
scheduleResolveOrReject @ zone.js:2527
then @ zone.js:2732
(anonymous) @ module.mjs:1755
Observable2._trySubscribe @ Observable.js:38
(anonymous) @ Observable.js:32
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ catchError.js:9
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ finalize.js:5
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ finalize.js:5
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
doInnerSub @ mergeInternals.js:19
outerNext @ mergeInternals.js:14
OperatorSubscriber2._this._next @ OperatorSubscriber.js:15
Subscriber2.next @ Subscriber.js:34
(anonymous) @ innerFrom.js:51
Observable2._trySubscribe @ Observable.js:38
(anonymous) @ Observable.js:32
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
mergeInternals @ mergeInternals.js:53
(anonymous) @ mergeMap.js:14
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ filter.js:6
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
(anonymous) @ map.js:6
(anonymous) @ lift.js:10
(anonymous) @ Observable.js:27
errorContext @ errorContext.js:19
Observable2.subscribe @ Observable.js:23
sendData @ login.ts:37
Login_Template_form_ngSubmit_4_listener @ login.html:5
executeListenerWithErrorHandling @ debug_node.mjs:14112
wrapListenerIn_markDirtyAndPreventDefault @ debug_node.mjs:14095
ConsumerObserver2.next @ Subscriber.js:96
Subscriber2._next @ Subscriber.js:63
Subscriber2.next @ Subscriber.js:34
(anonymous) @ Subject.js:41
errorContext @ errorContext.js:19
Subject2.next @ Subject.js:31
emit @ debug_node.mjs:7386
onSubmit @ forms.mjs:5683
FormGroupDirective_submit_HostBindingHandler @ forms.mjs:5777
executeListenerWithErrorHandling @ debug_node.mjs:14112
wrapListenerIn_markDirtyAndPreventDefault @ debug_node.mjs:14095
(anonymous) @ dom_renderer.mjs:746
invokeTask @ zone.js:431
(anonymous) @ debug_node.mjs:7516
onInvokeTask @ debug_node.mjs:7516
invokeTask @ zone.js:430
onInvokeTask @ debug_node.mjs:7841
invokeTask @ zone.js:430
runTask @ zone.js:161
invokeTask @ zone.js:515
invokeTask @ zone.js:1141
globalCallback @ zone.js:1172
globalZoneAwareCallback @ zone.js:1205
Zone - HTMLFormElement.addEventListener:submit
onScheduleTask @ debug_node.mjs:7510
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleEventTask @ zone.js:233
(anonymous) @ zone.js:1498
addEventListener @ dom_renderer.mjs:40
addEventListener @ dom_renderer.mjs:112
listen @ dom_renderer.mjs:728
listen @ browser.mjs:3425
listenToDomEvent @ debug_node.mjs:14179
listenerInternal @ debug_node.mjs:25656
ɵɵlistener @ debug_node.mjs:25594
FormGroupDirective_HostBindings @ forms.mjs:5776
invokeHostBindingsInCreationMode @ debug_node.mjs:9337
invokeDirectivesHostBindings @ debug_node.mjs:9320
createDirectivesInstances @ debug_node.mjs:9072
ɵɵelementStart @ debug_node.mjs:23396
Login_Template @ login.html:5
executeTemplate @ debug_node.mjs:9056
renderView @ debug_node.mjs:9678
renderComponent @ debug_node.mjs:9623
renderChildComponents @ debug_node.mjs:9726
renderView @ debug_node.mjs:9706
create @ debug_node.mjs:14630
createComponent @ debug_node.mjs:15004
activateWith @ router2.mjs:2787
initializeOutletWithName @ router2.mjs:2721
ngOnInit @ router2.mjs:2705
callHookInternal @ debug_node.mjs:860
callHook @ debug_node.mjs:887
callHooks @ debug_node.mjs:841
executeInitAndCheckHooks @ debug_node.mjs:791
refreshView @ debug_node.mjs:10107
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInComponent @ debug_node.mjs:10260
detectChangesInChildComponents @ debug_node.mjs:10338
refreshView @ debug_node.mjs:10147
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInEmbeddedViews @ debug_node.mjs:10229
refreshView @ debug_node.mjs:10121
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewIfAttached @ debug_node.mjs:10272
detectChangesInComponent @ debug_node.mjs:10260
detectChangesInChildComponents @ debug_node.mjs:10338
refreshView @ debug_node.mjs:10147
detectChangesInView @ debug_node.mjs:10312
detectChangesInViewWhileDirty @ debug_node.mjs:10001
detectChangesInternal @ debug_node.mjs:9989
synchronizeOnce @ debug_node.mjs:20631
synchronize @ debug_node.mjs:20590
tickImpl @ debug_node.mjs:20563
_tick @ debug_node.mjs:20552
(anonymous) @ debug_node.mjs:30742
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
run @ debug_node.mjs:7700
next @ debug_node.mjs:30739
ConsumerObserver2.next @ Subscriber.js:96
Subscriber2._next @ Subscriber.js:63
Subscriber2.next @ Subscriber.js:34
(anonymous) @ Subject.js:41
errorContext @ errorContext.js:19
Subject2.next @ Subject.js:31
emit @ debug_node.mjs:7386
checkStable @ debug_node.mjs:7768
onHasTask @ debug_node.mjs:7882
hasTask @ zone.js:451
_updateTaskCount @ zone.js:471
_updateTaskCount @ zone.js:266
runTask @ zone.js:179
drainMicroTaskQueue @ zone.js:612
Promise.then
nativeScheduleMicroTask @ zone.js:588
scheduleMicroTask @ zone.js:599
scheduleTask @ zone.js:420
onScheduleTask @ debug_node.mjs:7511
scheduleTask @ zone.js:411
onScheduleTask @ zone.js:273
scheduleTask @ zone.js:411
scheduleTask @ zone.js:207
scheduleMicroTask @ zone.js:227
scheduleResolveOrReject @ zone.js:2527
then @ zone.js:2732
runInitializers @ debug_node.mjs:20175
(anonymous) @ core.mjs:939
_callAndReportToErrorHandler @ core.mjs:1002
(anonymous) @ core.mjs:935
invoke @ zone.js:398
onInvoke @ debug_node.mjs:7854
invoke @ zone.js:397
run @ zone.js:113
run @ debug_node.mjs:7700
bootstrap @ core.mjs:894
internalCreateApplication @ core.mjs:2656
bootstrapApplication @ browser.mjs:411
(anonymous) @ main.ts:5
login.ts:48 HttpErrorResponse {headers: _HttpHeaders, status: 0, statusText: 'Unknown Error', url: null, ok: false, …}error: TypeError: Cannot read properties of null (reading 'length')
    at _HttpHeaders.applyUpdate (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:242:19)
    at http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:215:50
    at Array.forEach (<anonymous>)
    at _HttpHeaders.init (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:215:25)
    at _HttpHeaders.forEach (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:290:10)
    at _FetchBackend.createRequestInit (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:1533:17)
    at _FetchBackend.<anonymous> (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-IGXSWIR5.js?v=0213c632:1381:25)
    at Generator.next (<anonymous>)
    at http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/chunk-WDMUDEB6.js?v=0213c632:49:61
    at new ZoneAwarePromise (http://localhost:4200/@fs/home/agamal/Documents/Angular/freshcart/.angular/cache/20.3.12/freshcart/vite/deps/zone__js.js?v=0213c632:2171:23)headers: _HttpHeaders {headers: Map(0), normalizedNames: Map(0), lazyInit: undefined, lazyUpdate: null}message: "Http failure response for (unknown url): undefined undefined"name: "HttpErrorResponse"ok: falseredirected: undefinedstatus: 0statusText: "Unknown Error"type: undefinedurl: null[[Prototype]]: HttpResponseBase
 */
