# RxJS Reactive Semantic Matrix (RSM)
> One knowledge model. Multiple perspectives. One canonical source.

**RSM v0.1.0 — RxJS 7.8.2**

A topology-first overview of reactive computations. The six columns integrate the First Principles Vocabulary with RSN Type Algebra and Policy Algebra. Operator names are possible realizations, not the starting point.

## 1. The six columns

| Column | Responsibility | Question |
| --- | --- | --- |
| Topology | Structure | Where do values flow? |
| Family | Responsibility | What kind of computation? |
| Parameter | Specialization | What parameterizes the behavior? |
| Policy | Behavior | How do values flow? |
| Type | Value structure | What flows in and out? |
| RSN | Synthesis | How can we express the computation? |

~~~text
Topology - Family - Parameter - Policy - Type - RSN
RSN = Parameter + Policy + Type
~~~

The RSN expression is generated from the three constituent fields; it is not stored separately. It is a teaching expression, not an executable language or a full operator specification.

## 2. Coverage and reading rules

The canonical [matrix.json](matrix.json) contains **168 records**: 114 operator export names, 28 root-function export names, 18 selected additional parameterization variants, and 8 boundary/workflow patterns. The source inventories come from TOF and the Strategy Atlas. Each record has one primary topology view and may reference additional topology memberships. API aliases remain distinguishable by role/name, without duplicating the record across sections. All ten topology patterns are populated.

The overview tables group identical six-column presentations within a topology for readability. Identical presentations do not imply full semantic equivalence. Expand each implementation cross-reference below the table to locate every matching canonical record. Exact behavior remains the responsibility of detailed operator semantics.

The topology column includes the pattern name and port cardinality. In the primary value-flow view, control ports and internal connections may be omitted; Combination includes the coordinated input descriptions. A unary share signature is compatible with runtime fan-out. Buffering, Windowing, Dynamic Expansion and Flattening refine the 1 -> 1 structure, not four new port cardinalities. Feedback is a recurrence/cycle view, not an automatic graph property of stateful operators.

The Family column uses the 11 existing canonical policy family codes. A trailing `~` marks a teaching affinity (e.g. TIM for time production) rather than a primary operator strategy; `-` means the source/sink boundary has no canonical operator policy family. This preserves the canonical vocabulary instead of inventing a twelfth family.

Parameter is the selected essential specialization, not a complete TypeScript argument list. `-` means no separate parameter shown; `()` is a unit/factory input. `?` on a parameter denotes an optional supplied parameter in this overview. Static combinator types show all input streams; their pipeable counterparts put additional input descriptions into Parameter. Source factory Type shows the produced stream or factory result. Consumption Type may return Close or a Promise, neither an outgoing Observable. `T!` and `T?` describe intended next cardinality conditional on normal execution. Cancellation, failure and empty input can change observed results.

Policies reuse RSN v0.3 and TOF named labels. Named labels are provisional readable descriptions, not new formal RSN syntax. For instance `--` is fixed waiting without downstream next, `---` upstream silence, `!|` first, `|!` latest, and `[P]*` repeats the whole interval. Scheduler, sharing, cancellation, renewal and terminal behavior remain explicit in complete semantic specifications. Default/representative signatures abstract away optional overloads; this is an overview, not an exhaustive overload catalogue.

### Canonical families

| Code | Family |
| --- | --- |
| `BND` | Boundary |
| `CON` | Concurrency |
| `COO` | Coordination |
| `LIF` | Lifetime |
| `OBS` | Observation |
| `PRO` | Protocol |
| `ERR` | Error & Recovery |
| `SCH` | Scheduling |
| `SHR` | Sharing |
| `TIM` | Timing |
| `VAL` | Value |

### Topology index

| Topology | Ports | Canonical records | Overview rows |
| --- | --- | ---: | ---: |
| [Production](#1-production) | `0 -> 1` | 23 | 23 |
| [Transformation](#2-transformation) | `1 -> 1` | 65 | 64 |
| [Combination](#3-combination) | `N -> 1` | 23 | 17 |
| [Distribution](#4-distribution) | `1 -> N` | 14 | 13 |
| [Consumption](#5-consumption) | `1 -> 0` | 4 | 4 |
| [Dynamic Expansion](#6-dynamic-expansion) | `1 -> 1` | 1 | 1 |
| [Flattening](#7-flattening) | `1 -> 1` | 16 | 13 |
| [Buffering](#8-buffering) | `1 -> 1` | 7 | 7 |
| [Windowing](#9-windowing) | `1 -> 1` | 7 | 7 |
| [Feedback](#10-feedback) | `cycle / recurrence` | 8 | 8 |

## 3. The Reactive Semantic Matrix

### 1. Production

Describe a source; source parameters are not primary incoming Observable ports.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Production (0 -> 1) | `-` | `I(T)` | `adapt(input)` | `T*` | `I(T) adapt(input) T*` |
| Production (0 -> 1) | `-` | `()` | `atSubscribe(complete)` | `Never*` | `() atSubscribe(complete) Never*` |
| Production (0 -> 1) | `-` | `-` | `atSubscribe(complete)` | `Never*` | `atSubscribe(complete) Never*` |
| Production (0 -> 1) | `-` | `(() -> E)` | `atSubscribe(error)` | `Never*` | `(() -> E) atSubscribe(error) Never*` |
| Production (0 -> 1) | `-` | `T[]` | `enumerate` | `T*` | `T[] enumerate T*` |
| Production (0 -> 1) | `-` | `Record(K,V)` | `enumerate` | `(K x V)*` | `Record(K,V) enumerate (K x V)*` |
| Production (0 -> 1) | `-` | `Int x N` | `enumerate` | `Int*` | `Int x N enumerate Int*` |
| Production (0 -> 1) | `-` | `S x (S -> Bool) x (S -> S) x (S -> T)` | `iterate` | `T*` | `(S x (S -> Bool) x (S -> S) x (S -> T)) iterate T*` |
| Production (0 -> 1) | `-` | `()` | `noNotifications` | `Never*` | `() noNotifications Never*` |
| Production (0 -> 1) | `-` | `-` | `noNotifications` | `Never*` | `noNotifications Never*` |
| Production (0 -> 1) | `-` | `CallbackFn` | `onCallback` | `(Args -> T*)` | `CallbackFn onCallback (Args -> T*)` |
| Production (0 -> 1) | `-` | `NodeCallbackFn` | `onCallbackOrError` | `(Args -> T*)` | `NodeCallbackFn onCallbackOrError (Args -> T*)` |
| Production (0 -> 1) | `-` | `Target x EventName` | `onEvent` | `T*` | `Target x EventName onEvent T*` |
| Production (0 -> 1) | `-` | `Add x Remove` | `onEvent` | `T*` | `Add x Remove onEvent T*` |
| Production (0 -> 1) | `-` | `(() -> T*)` | `onSubscribe(factory)` | `T*` | `(() -> T*) onSubscribe(factory) T*` |
| Production (0 -> 1) | `-` | `(() -> Bool) x T* x R*` | `onSubscribe(select)` | `(T \| R)*` | `((() -> Bool) x T* x R*) onSubscribe(select) (T \| R)*` |
| Production (0 -> 1) | `-` | `(() -> Resource) x (Resource -> T*)` | `scopeResource` | `T*` | `(() -> Resource) x (Resource -> T*) scopeResource T*` |
| Production (0 -> 1) | `SCH~` | `I(T) x Sch` | `schedule(input)` | `T*` | `I(T) x Sch schedule(input) T*` |
| Production (0 -> 1) | `TIM~` | `d` | `--0!` | `N!` | `d --0! N!` |
| Production (0 -> 1) | `TIM~` | `t` | `--0!` | `N!` | `t --0! N!` |
| Production (0 -> 1) | `TIM~` | `d` | `(/n++)*` | `N*` | `d (/n++)* N*` |
| Production (0 -> 1) | `TIM~` | `()` | `frameClock` | `(t x dt)*` | `() frameClock (t x dt)*` |
| Production (0 -> 1) | `TIM~` | `(d \| t) x d` | `start(dOrDate, /n++)` | `N*` | `(d \| t) x d start(dOrDate, /n++) N*` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `from` (root) | `root:from` |
| 2 | `empty` (root) | `root:empty` |
| 3 | `EMPTY` (pattern) | `pattern:EMPTY` |
| 4 | `throwError` (root) | `root:throwError` |
| 5 | `of` (root) | `root:of` |
| 6 | `pairs` (root) | `root:pairs` |
| 7 | `range` (root) | `root:range` |
| 8 | `generate` (root) | `root:generate` |
| 9 | `never` (root) | `root:never` |
| 10 | `NEVER` (pattern) | `pattern:NEVER` |
| 11 | `bindCallback` (root) | `root:bindCallback` |
| 12 | `bindNodeCallback` (root) | `root:bindNodeCallback` |
| 13 | `fromEvent` (root) | `root:fromEvent` |
| 14 | `fromEventPattern` (root) | `root:fromEventPattern` |
| 15 | `defer` (root) | `root:defer` |
| 16 | `iif` (root) | `root:iif` |
| 17 | `using` (root) | `root:using` |
| 18 | `scheduled` (root) | `root:scheduled` |
| 19 | `timer` (root) | `root:timer` |
| 20 | `timer (Date)` (variant) | `variant:timer:13` |
| 21 | `interval` (root) | `root:interval` |
| 22 | `animationFrames` (root) | `root:animationFrames` |
| 23 | `timer (periodic)` (variant) | `variant:timer:14` |

</details>

### 2. Transformation

Modify or observe a primary stream. Control streams and internal connections may add ports.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Transformation (1 -> 1) | `CON` | `(S x T -> S*) x S` | `onlyLatest(state)` | `T* -> S*` | `((S x T -> S*) x S) onlyLatest(state) (T* -> S*)` |
| Transformation (1 -> 1) | `CON` | `(S x T -> S*) x S` | `overlap(state)` | `T* -> S*` | `((S x T -> S*) x S) overlap(state) (T* -> S*)` |
| Transformation (1 -> 1) | `ERR` | `(() -> E)` | `atEmptyComplete(error)` | `T* -> T*` | `(() -> E) atEmptyComplete(error) (T* -> T*)` |
| Transformation (1 -> 1) | `ERR` | `(E x T* -> R*)` | `onError(replace)` | `T* -> (T \| R)*` | `(E x T* -> R*) onError(replace) (T* -> (T \| R)*)` |
| Transformation (1 -> 1) | `LIF` | `N` | `atComplete(lastN)` | `T* -> T*` | `N atComplete(lastN) (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `U*` | `closeOn(next)` | `T* -> T*` | `U* closeOn(next) (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `(T -> Bool)?` | `exactlyOneMatch` | `T* -> T!` | `((T -> Bool)?) exactlyOneMatch (T* -> T!)` |
| Transformation (1 -> 1) | `LIF` | `N` | `firstN` | `T* -> T*` | `N firstN (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `N` | `lagN` | `T* -> T*` | `N lagN (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `U*` | `openOn(next)` | `T* -> T*` | `U* openOn(next) (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `(T -> Bool)` | `openOn(predicateFalse)` | `T* -> T*` | `(T -> Bool) openOn(predicateFalse) (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `N` | `skipN` | `T* -> T*` | `N skipN (T* -> T*)` |
| Transformation (1 -> 1) | `LIF` | `(T -> Bool)` | `untilFalse` | `T* -> T*` | `(T -> Bool) untilFalse (T* -> T*)` |
| Transformation (1 -> 1) | `OBS` | `Observer(T)` | `observeLifecycle` | `T* -> T*` | `Observer(T) observeLifecycle (T* -> T*)` |
| Transformation (1 -> 1) | `OBS` | `Action` | `onClose(action)` | `T* -> T*` | `Action onClose(action) (T* -> T*)` |
| Transformation (1 -> 1) | `PRO` | `-` | `decodeNotifications` | `Notification(T,E)* -> T*` | `decodeNotifications (Notification(T,E)* -> T*)` |
| Transformation (1 -> 1) | `PRO` | `-` | `encodeNotifications` | `T* -> Notification(T,E)*` | `encodeNotifications (T* -> Notification(T,E)*)` |
| Transformation (1 -> 1) | `SCH` | `Sch x d?` | `schedule(connection)` | `T* -> T*` | `Sch x d? schedule(connection) (T* -> T*)` |
| Transformation (1 -> 1) | `SCH` | `Sch x d?` | `schedule(notifications)` | `T* -> T*` | `Sch x d? schedule(notifications) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `(---\|!)*` | `T* -> T*` | `d (---\|!)* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `(/\|+!)*` | `T* -> T*` | `d (/\|+!)* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `[--]*` | `T* -> T*` | `d [--]* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `[--\|!]*` | `T* -> T*` | `d [--\|!]* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `[!\|--]*` | `T* -> T*` | `d [!\|--]* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `[!\|--\|!]*` | `T* -> T*` | `d [!\|--\|!]* (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `@+` | `T* -> T*` | `d @+ (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `Sch?` | `@dt` | `T* -> (dt x T)*` | `Sch? @dt (T* -> (dt x T)*)` |
| Transformation (1 -> 1) | `TIM` | `Sch?` | `@t` | `T* -> (t x T)*` | `Sch? @t (T* -> (t x T)*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*) x V*` | `connectOn(nextOrComplete)` | `T* -> T*` | `((T -> U*) x V*) connectOn(nextOrComplete) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `d x R*` | `deadline(each: d, switch: R*)` | `T* -> (T \| R)*` | `d x R* deadline(each: d, switch: R*) (T* -> (T \| R)*)` |
| Transformation (1 -> 1) | `TIM` | `d` | `deadline(each: d)` | `T* -> T*` | `d deadline(each: d) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `(d \| t) x d` | `deadline(first, each)` | `T* -> T*` | `(d \| t) x d deadline(first, each) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `t x R*` | `deadline(first, switch)` | `T* -> (T \| R)*` | `t x R* deadline(first, switch) (T* -> (T \| R)*)` |
| Transformation (1 -> 1) | `TIM` | `(d \| t)` | `deadline(first)` | `T* -> T*` | `(d \| t) deadline(first) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `C x (Info -> R*)` | `deadline(switch)` | `T* -> (T \| R)*` | `(C x (Info -> R*)) deadline(switch) (T* -> (T \| R)*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*)` | `firstThen(waitNext)` | `T* -> T*` | `(T -> U*) firstThen(waitNext) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*)` | `latestAt(next, renewOnEmit)` | `T* -> T*` | `(T -> U*) latestAt(next, renewOnEmit) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*)` | `latestAt(next)` | `T* -> T*` | `(T -> U*) latestAt(next) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*)` | `latestUntil(next)` | `T* -> T*` | `(T -> U*) latestUntil(next) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `U*` | `onNext(latestFresh)` | `T* -> T*` | `U* onNext(latestFresh) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `t` | `releaseAt(t)` | `T* -> T*` | `t releaseAt(t) (T* -> T*)` |
| Transformation (1 -> 1) | `TIM` | `(T -> U*)` | `releaseOn(next)` | `T* -> T*` | `(T -> U*) releaseOn(next) (T* -> T*)` |
| Transformation (1 -> 1) | `VAL` | `(S x T -> S) x S` | `accumulate` | `T* -> S*` | `((S x T -> S) x S) accumulate (T* -> S*)` |
| Transformation (1 -> 1) | `VAL` | `(S x T -> S) x S` | `atComplete(accumulate)` | `T* -> S!` | `((S x T -> S) x S) atComplete(accumulate) (T* -> S!)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)?` | `atComplete(count)` | `T* -> N!` | `((T -> Bool)?) atComplete(count) (T* -> N!)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)?` | `atComplete(lastMatch)` | `T* -> T!` | `((T -> Bool)?) atComplete(lastMatch) (T* -> T!)` |
| Transformation (1 -> 1) | `VAL` | `cmp?` | `atComplete(max)` | `T* -> T?` | `cmp? atComplete(max) (T* -> T?)` |
| Transformation (1 -> 1) | `VAL` | `cmp?` | `atComplete(min)` | `T* -> T?` | `cmp? atComplete(min) (T* -> T?)` |
| Transformation (1 -> 1) | `VAL` | `R` | `atEmptyComplete(default)` | `T* -> (T \| R)*` | `R atEmptyComplete(default) (T* -> (T \| R)*)` |
| Transformation (1 -> 1) | `VAL` | `N` | `atIndex` | `T* -> T!` | `N atIndex (T* -> T!)` |
| Transformation (1 -> 1) | `VAL` | `(T -> K) x U*?` | `clearKeysOn(next)` | `T* -> T*` | `((T -> K) x U*?) clearKeysOn(next) (T* -> T*)` |
| Transformation (1 -> 1) | `VAL` | `R` | `constant` | `T* -> R*` | `R constant (T* -> R*)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)` | `firstMatch` | `T* -> (T \| Undefined)!` | `(T -> Bool) firstMatch (T* -> (T \| Undefined)!)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)?` | `firstMatch` | `T* -> T!` | `((T -> Bool)?) firstMatch (T* -> T!)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)` | `firstMatchIndex` | `T* -> Int!` | `(T -> Bool) firstMatchIndex (T* -> Int!)` |
| Transformation (1 -> 1) | `VAL` | `-` | `previousCurrent` | `T* -> (T x T)*` | `previousCurrent (T* -> (T x T)*)` |
| Transformation (1 -> 1) | `VAL` | `cmp?` | `previousEmitted` | `T* -> T*` | `cmp? previousEmitted (T* -> T*)` |
| Transformation (1 -> 1) | `VAL` | `Key` | `previousEmitted` | `T* -> T*` | `Key previousEmitted (T* -> T*)` |
| Transformation (1 -> 1) | `VAL` | `(T -> R)` | `project` | `T* -> R*` | `(T -> R) project (T* -> R*)` |
| Transformation (1 -> 1) | `VAL` | `KeyPath` | `projectPath` | `T* -> R*` | `KeyPath projectPath (T* -> R*)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)` | `select` | `T* -> T*` | `(T -> Bool) select (T* -> T*)` |
| Transformation (1 -> 1) | `VAL` | `(T -> Bool)` | `shortCircuit` | `T* -> Bool!` | `(T -> Bool) shortCircuit (T* -> Bool!)` |
| Transformation (1 -> 1) | `VAL` | `-` | `shortCircuit` | `T* -> Bool!` | `shortCircuit (T* -> Bool!)` |
| Transformation (1 -> 1) | `VAL` | `-` | `terminalsOnly` | `T* -> Never*` | `terminalsOnly (T* -> Never*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `switchScan` (operator) | `operator:switchScan` |
| 2 | `mergeScan` (operator) | `operator:mergeScan` |
| 3 | `throwIfEmpty` (operator) | `operator:throwIfEmpty` |
| 4 | `catchError` (operator) | `operator:catchError` |
| 5 | `takeLast` (operator) | `operator:takeLast` |
| 6 | `takeUntil` (operator) | `operator:takeUntil` |
| 7 | `single` (operator) | `operator:single` |
| 8 | `take` (operator) | `operator:take` |
| 9 | `skipLast` (operator) | `operator:skipLast` |
| 10 | `skipUntil` (operator) | `operator:skipUntil` |
| 11 | `skipWhile` (operator) | `operator:skipWhile` |
| 12 | `skip` (operator) | `operator:skip` |
| 13 | `takeWhile` (operator) | `operator:takeWhile` |
| 14 | `tap` (operator) | `operator:tap` |
| 15 | `finalize` (operator) | `operator:finalize` |
| 16 | `dematerialize` (operator) | `operator:dematerialize` |
| 17 | `materialize` (operator) | `operator:materialize` |
| 18 | `subscribeOn` (operator) | `operator:subscribeOn` |
| 19 | `observeOn` (operator) | `operator:observeOn` |
| 20 | `debounceTime` (operator) | `operator:debounceTime` |
| 21 | `sampleTime` (operator) | `operator:sampleTime` |
| 22 | `throttleTime (leading=false, trailing=false)` (variant) | `variant:throttleTime:4` |
| 23 | `auditTime` (operator); `throttleTime (leading=false, trailing=true)` (variant) | `operator:auditTime`; `variant:throttleTime:2` |
| 24 | `throttleTime` (operator) | `operator:throttleTime` |
| 25 | `throttleTime (leading=true, trailing=true)` (variant) | `variant:throttleTime:3` |
| 26 | `delay` (operator) | `operator:delay` |
| 27 | `timeInterval` (operator) | `operator:timeInterval` |
| 28 | `timestamp` (operator) | `operator:timestamp` |
| 29 | `delayWhen (subscriptionDelay)` (variant) | `variant:delayWhen:12` |
| 30 | `timeoutWith` (operator) | `operator:timeoutWith` |
| 31 | `timeout` (operator) | `operator:timeout` |
| 32 | `timeout (first + each)` (variant) | `variant:timeout:8` |
| 33 | `timeoutWith (Date)` (variant) | `variant:timeoutWith:10` |
| 34 | `timeout (first only)` (variant) | `variant:timeout:6` |
| 35 | `timeout (with fallback)` (variant) | `variant:timeout:9` |
| 36 | `throttle` (operator) | `operator:throttle` |
| 37 | `throttle (leading=false, trailing=true)` (variant) | `variant:throttle:5` |
| 38 | `audit` (operator) | `operator:audit` |
| 39 | `debounce` (operator) | `operator:debounce` |
| 40 | `sample` (operator) | `operator:sample` |
| 41 | `delay (Date)` (variant) | `variant:delay:11` |
| 42 | `delayWhen` (operator) | `operator:delayWhen` |
| 43 | `scan` (operator) | `operator:scan` |
| 44 | `reduce` (operator) | `operator:reduce` |
| 45 | `count` (operator) | `operator:count` |
| 46 | `last` (operator) | `operator:last` |
| 47 | `max` (operator) | `operator:max` |
| 48 | `min` (operator) | `operator:min` |
| 49 | `defaultIfEmpty` (operator) | `operator:defaultIfEmpty` |
| 50 | `elementAt` (operator) | `operator:elementAt` |
| 51 | `distinct` (operator) | `operator:distinct` |
| 52 | `mapTo` (operator) | `operator:mapTo` |
| 53 | `find` (operator) | `operator:find` |
| 54 | `first` (operator) | `operator:first` |
| 55 | `findIndex` (operator) | `operator:findIndex` |
| 56 | `pairwise` (operator) | `operator:pairwise` |
| 57 | `distinctUntilChanged` (operator) | `operator:distinctUntilChanged` |
| 58 | `distinctUntilKeyChanged` (operator) | `operator:distinctUntilKeyChanged` |
| 59 | `map` (operator) | `operator:map` |
| 60 | `pluck` (operator) | `operator:pluck` |
| 61 | `filter` (operator) | `operator:filter` |
| 62 | `every` (operator) | `operator:every` |
| 63 | `isEmpty` (operator) | `operator:isEmpty` |
| 64 | `ignoreElements` (operator) | `operator:ignoreElements` |

</details>

### 3. Combination

Coordinate multiple primary value streams; the pipeable view fixes other inputs as parameters.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Combination (N -> 1) | `COO` | `-` | `atAllComplete(last)` | `T* x R* -> (T x R)?` | `atAllComplete(last) (T* x R* -> (T x R)?)` |
| Combination (N -> 1) | `COO` | `R*` | `coordinate(index)` | `T* -> (T x R)*` | `R* coordinate(index) (T* -> (T x R)*)` |
| Combination (N -> 1) | `COO` | `-` | `coordinate(index)` | `T* x R* -> (T x R)*` | `coordinate(index) (T* x R* -> (T x R)*)` |
| Combination (N -> 1) | `COO` | `R*` | `coordinate(latest)` | `T* -> (T x R)*` | `R* coordinate(latest) (T* -> (T x R)*)` |
| Combination (N -> 1) | `COO` | `-` | `coordinate(latest)` | `T* x R* -> (T x R)*` | `coordinate(latest) (T* x R* -> (T x R)*)` |
| Combination (N -> 1) | `COO` | `R*` | `coordinate(sourceLatest)` | `T* -> (T x R)*` | `R* coordinate(sourceLatest) (T* -> (T x R)*)` |
| Combination (N -> 1) | `COO` | `R*` | `firstWins` | `T* -> (T \| R)*` | `R* firstWins (T* -> (T \| R)*)` |
| Combination (N -> 1) | `COO` | `-` | `firstWins` | `T* x R* -> (T \| R)*` | `firstWins (T* x R* -> (T \| R)*)` |
| Combination (N -> 1) | `COO` | `R*` | `overlap` | `T* -> (T \| R)*` | `R* overlap (T* -> (T \| R)*)` |
| Combination (N -> 1) | `COO` | `-` | `overlap` | `T* x R* -> (T \| R)*` | `overlap (T* x R* -> (T \| R)*)` |
| Combination (N -> 1) | `COO` | `R*` | `queue` | `T* -> (T \| R)*` | `R* queue (T* -> (T \| R)*)` |
| Combination (N -> 1) | `COO` | `-` | `queue` | `T* x R* -> (T \| R)*` | `queue (T* x R* -> (T \| R)*)` |
| Combination (N -> 1) | `ERR` | `R*` | `onTerminal(advance)` | `T* -> (T \| R)*` | `R* onTerminal(advance) (T* -> (T \| R)*)` |
| Combination (N -> 1) | `ERR` | `-` | `onTerminal(advance)` | `T* x R* -> (T \| R)*` | `onTerminal(advance) (T* x R* -> (T \| R)*)` |
| Combination (N -> 1) | `VAL` | `T*` | `coordinate(sequenceEquality)` | `T* -> Bool!` | `T* coordinate(sequenceEquality) (T* -> Bool!)` |
| Combination (N -> 1) | `VAL` | `R[]` | `prefix` | `T* -> (T \| R)*` | `R[] prefix (T* -> (T \| R)*)` |
| Combination (N -> 1) | `VAL` | `R[]` | `suffixOnComplete` | `T* -> (T \| R)*` | `R[] suffixOnComplete (T* -> (T \| R)*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `forkJoin` (root) | `root:forkJoin` |
| 2 | `zip` (operator); `zipWith` (operator) | `operator:zip`; `operator:zipWith` |
| 3 | `zip` (root) | `root:zip` |
| 4 | `combineLatest` (operator); `combineLatestWith` (operator) | `operator:combineLatest`; `operator:combineLatestWith` |
| 5 | `combineLatest` (root) | `root:combineLatest` |
| 6 | `withLatestFrom` (operator) | `operator:withLatestFrom` |
| 7 | `race` (operator); `raceWith` (operator) | `operator:race`; `operator:raceWith` |
| 8 | `race` (root) | `root:race` |
| 9 | `merge` (operator); `mergeWith` (operator) | `operator:merge`; `operator:mergeWith` |
| 10 | `merge` (root) | `root:merge` |
| 11 | `concat` (operator); `concatWith` (operator) | `operator:concat`; `operator:concatWith` |
| 12 | `concat` (root) | `root:concat` |
| 13 | `onErrorResumeNext` (operator); `onErrorResumeNextWith` (operator) | `operator:onErrorResumeNext`; `operator:onErrorResumeNextWith` |
| 14 | `onErrorResumeNext` (root) | `root:onErrorResumeNext` |
| 15 | `sequenceEqual` (operator) | `operator:sequenceEqual` |
| 16 | `startWith` (operator) | `operator:startWith` |
| 17 | `endWith` (operator) | `operator:endWith` |

</details>

### 4. Distribution

Runtime shared fan-out or multiple returned descriptions. Partition does not implicitly share; share is unary at the description level.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Distribution (1 -> N) | `SHR` | `-` | `atComplete(replayLast)` | `T* -> Conn(T)` | `atComplete(replayLast) (T* -> Conn(T))` |
| Distribution (1 -> N) | `SHR` | `-` | `connectOnSubscribers` | `Conn(T) -> T*` | `connectOnSubscribers (Conn(T) -> T*)` |
| Distribution (1 -> N) | `SHR` | `-` | `manualMulticast` | `T* -> Conn(T)` | `manualMulticast (T* -> Conn(T))` |
| Distribution (1 -> N) | `SHR` | `C` | `manualMulticast` | `T* -> Conn(T)` | `C manualMulticast (T* -> Conn(T))` |
| Distribution (1 -> N) | `SHR` | `C` | `replay(age < d)` | `T* -> Conn(T)` | `C replay(age < d) (T* -> Conn(T))` |
| Distribution (1 -> N) | `SHR` | `C` | `replay(age < d)` | `T* -> T*` | `C replay(age < d) (T* -> T*)` |
| Distribution (1 -> N) | `SHR` | `N x d` | `replay(age < d)` | `T* -> T*` | `N x d replay(age < d) (T* -> T*)` |
| Distribution (1 -> N) | `SHR` | `T` | `replayLatest(seed)` | `T* -> Conn(T)` | `T replayLatest(seed) (T* -> Conn(T))` |
| Distribution (1 -> N) | `SHR` | `C` | `resetOn(notifierNext)` | `T* -> T*` | `C resetOn(notifierNext) (T* -> T*)` |
| Distribution (1 -> N) | `SHR` | `(T* -> R*)` | `scopedMulticast` | `T* -> R*` | `(T* -> R*) scopedMulticast (T* -> R*)` |
| Distribution (1 -> N) | `SHR` | `C?` | `share` | `T* -> T*` | `C? share (T* -> T*)` |
| Distribution (1 -> N) | `VAL` | `(T -> Bool)` | `split(predicate)` | `T* -> (T* x T*)` | `(T -> Bool) split(predicate) (T* -> (T* x T*))` |
| Distribution (1 -> N) | `VAL` | `T -> Bool` | `split(predicate)` | `T* -> (T* x T*)` | `(T -> Bool) split(predicate) (T* -> (T* x T*))` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `publishLast` (operator) | `operator:publishLast` |
| 2 | `refCount` (operator) | `operator:refCount` |
| 3 | `connectable` (root); `publish` (operator) | `root:connectable`; `operator:publish` |
| 4 | `multicast` (operator) | `operator:multicast` |
| 5 | `publishReplay` (operator) | `operator:publishReplay` |
| 6 | `shareReplay` (operator) | `operator:shareReplay` |
| 7 | `shareReplay (windowTime)` (variant) | `variant:shareReplay:20` |
| 8 | `publishBehavior` (operator) | `operator:publishBehavior` |
| 9 | `share (delayed reset)` (variant) | `variant:share:19` |
| 10 | `connect` (operator) | `operator:connect` |
| 11 | `share` (operator) | `operator:share` |
| 12 | `partition` (operator) | `operator:partition` |
| 13 | `partition` (root) | `root:partition` |

</details>

### 5. Consumption

Connect a sink or convert to an external result; no outgoing Observable port. Close or Promise results are not stream ports.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Consumption (1 -> 0) | `-` | `-` | `atComplete(last)` | `T* -> Promise(T)` | `atComplete(last) (T* -> Promise(T))` |
| Consumption (1 -> 0) | `-` | `Observer(T,E)` | `consume` | `T* -> Close` | `Observer(T,E) consume (T* -> Close)` |
| Consumption (1 -> 0) | `-` | `T -> ()` | `consumeUntilTerminal` | `T* -> Promise(())` | `(T -> ()) consumeUntilTerminal (T* -> Promise(()))` |
| Consumption (1 -> 0) | `-` | `-` | `firstThenClose` | `T* -> Promise(T)` | `firstThenClose (T* -> Promise(T))` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `lastValueFrom` (pattern) | `pattern:lastValueFrom` |
| 2 | `Observable.subscribe` (pattern) | `pattern:subscribe` |
| 3 | `Observable.forEach` (pattern) | `pattern:forEach` |
| 4 | `firstValueFrom` (pattern) | `pattern:firstValueFrom` |

</details>

### 6. Dynamic Expansion

Describe inner Observables as values, without implicitly subscribing to them.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Dynamic Expansion (1 -> 1) | `VAL` | `T -> R*` | `project` | `T* -> (R*)*` | `(T -> R*) project (T* -> (R*)*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `map(project returning R*)` (pattern) | `pattern:map-inner` |

</details>

### 7. Flattening

Connect higher-order streams and combine inner executions. Some operators include projection internally.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Flattening (1 -> 1) | `CON` | `-` | `ignoreWhileBusy` | `(T*)* -> T*` | `ignoreWhileBusy ((T*)* -> T*)` |
| Flattening (1 -> 1) | `CON` | `(T -> R*)` | `ignoreWhileBusy` | `T* -> R*` | `(T -> R*) ignoreWhileBusy (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `-` | `onlyLatest` | `(T*)* -> T*` | `onlyLatest ((T*)* -> T*)` |
| Flattening (1 -> 1) | `CON` | `(T -> R*)` | `onlyLatest` | `T* -> R*` | `(T -> R*) onlyLatest (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `R*` | `onlyLatest` | `T* -> R*` | `R* onlyLatest (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `(T -> R*)` | `overlap` | `T* -> R*` | `(T -> R*) overlap (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `-` | `overlap` | `(T*)* -> T*` | `overlap ((T*)* -> T*)` |
| Flattening (1 -> 1) | `CON` | `R*` | `overlap` | `T* -> R*` | `R* overlap (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `-` | `queue` | `(T*)* -> T*` | `queue ((T*)* -> T*)` |
| Flattening (1 -> 1) | `CON` | `(T -> R*)` | `queue` | `T* -> R*` | `(T -> R*) queue (T* -> R*)` |
| Flattening (1 -> 1) | `CON` | `R*` | `queue` | `T* -> R*` | `R* queue (T* -> R*)` |
| Flattening (1 -> 1) | `COO` | `-` | `coordinate(index, afterOuterComplete)` | `(T*)* -> (T[])*` | `coordinate(index, afterOuterComplete) ((T*)* -> (T[])*)` |
| Flattening (1 -> 1) | `COO` | `-` | `coordinate(latest, afterOuterComplete)` | `(T*)* -> (T[])*` | `coordinate(latest, afterOuterComplete) ((T*)* -> (T[])*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `exhaust` (operator); `exhaustAll` (operator) | `operator:exhaust`; `operator:exhaustAll` |
| 2 | `exhaustMap` (operator) | `operator:exhaustMap` |
| 3 | `switchAll` (operator) | `operator:switchAll` |
| 4 | `switchMap` (operator) | `operator:switchMap` |
| 5 | `switchMapTo` (operator) | `operator:switchMapTo` |
| 6 | `flatMap` (operator); `mergeMap` (operator) | `operator:flatMap`; `operator:mergeMap` |
| 7 | `mergeAll` (operator) | `operator:mergeAll` |
| 8 | `mergeMapTo` (operator) | `operator:mergeMapTo` |
| 9 | `concatAll` (operator) | `operator:concatAll` |
| 10 | `concatMap` (operator) | `operator:concatMap` |
| 11 | `concatMapTo` (operator) | `operator:concatMapTo` |
| 12 | `zipAll` (operator) | `operator:zipAll` |
| 13 | `combineAll` (operator); `combineLatestAll` (operator) | `operator:combineAll`; `operator:combineLatestAll` |

</details>

### 8. Buffering

Collect values into arrays, possibly one final array.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Buffering (1 -> 1) | `BND` | `d` | `(/[])*` | `T* -> (T[])*` | `d (/[])* (T* -> (T[])*)` |
| Buffering (1 -> 1) | `BND` | `-` | `atComplete([])` | `T* -> (T[])!` | `atComplete([]) (T* -> (T[])!)` |
| Buffering (1 -> 1) | `BND` | `N` | `countBoundary([])` | `T* -> (T[])*` | `N countBoundary([]) (T* -> (T[])*)` |
| Buffering (1 -> 1) | `BND` | `U*` | `onNext([])` | `T* -> (T[])*` | `U* onNext([]) (T* -> (T[])*)` |
| Buffering (1 -> 1) | `BND` | `d x d? x N?` | `openEvery(d2, [], closeAt(d1, count))` | `T* -> (T[])*` | `d x d? x N? openEvery(d2, [], closeAt(d1, count)) (T* -> (T[])*)` |
| Buffering (1 -> 1) | `BND` | `(() -> U*)` | `renewOn(next, [])` | `T* -> (T[])*` | `(() -> U*) renewOn(next, []) (T* -> (T[])*)` |
| Buffering (1 -> 1) | `BND` | `U* x (U -> V*)` | `toggle([])` | `T* -> (T[])*` | `(U* x (U -> V*)) toggle([]) (T* -> (T[])*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `bufferTime` (operator) | `operator:bufferTime` |
| 2 | `toArray` (operator) | `operator:toArray` |
| 3 | `bufferCount` (operator) | `operator:bufferCount` |
| 4 | `buffer` (operator) | `operator:buffer` |
| 5 | `bufferTime (span, creation interval, max size)` (variant) | `variant:bufferTime:15` |
| 6 | `bufferWhen` (operator) | `operator:bufferWhen` |
| 7 | `bufferToggle` (operator) | `operator:bufferToggle` |

</details>

### 9. Windowing

Organize values into live inner streams, including keyed groups.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Windowing (1 -> 1) | `BND` | `d` | `(/<>)*` | `T* -> (T*)*` | `d (/<>)* (T* -> (T*)*)` |
| Windowing (1 -> 1) | `BND` | `(T -> K)` | `closeGroupOn(duration)` | `T* -> G(K,T)*` | `(T -> K) closeGroupOn(duration) (T* -> G(K,T)*)` |
| Windowing (1 -> 1) | `BND` | `N` | `countBoundary(<>)` | `T* -> (T*)*` | `N countBoundary(<>) (T* -> (T*)*)` |
| Windowing (1 -> 1) | `BND` | `U*` | `onNext(<>)` | `T* -> (T*)*` | `U* onNext(<>) (T* -> (T*)*)` |
| Windowing (1 -> 1) | `BND` | `d x d? x N?` | `openEvery(d2, <>, closeAt(d1, count))` | `T* -> (T*)*` | `d x d? x N? openEvery(d2, <>, closeAt(d1, count)) (T* -> (T*)*)` |
| Windowing (1 -> 1) | `BND` | `(() -> U*)` | `renewOn(nextOrComplete, <>)` | `T* -> (T*)*` | `(() -> U*) renewOn(nextOrComplete, <>) (T* -> (T*)*)` |
| Windowing (1 -> 1) | `BND` | `U* x (U -> V*)` | `toggle(<>)` | `T* -> (T*)*` | `(U* x (U -> V*)) toggle(<>) (T* -> (T*)*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `windowTime` (operator) | `operator:windowTime` |
| 2 | `groupBy` (operator) | `operator:groupBy` |
| 3 | `windowCount` (operator) | `operator:windowCount` |
| 4 | `window` (operator) | `operator:window` |
| 5 | `windowTime (span, creation interval, max size)` (variant) | `variant:windowTime:16` |
| 6 | `windowWhen` (operator) | `operator:windowWhen` |
| 7 | `windowToggle` (operator) | `operator:windowToggle` |

</details>

### 10. Feedback

Recursive or reconnecting execution, or explicit workflow feedback. Recurrence does not necessarily imply a graph cycle.

| Topology | Family | Parameter | Policy | Type | RSN |
| --- | --- | --- | --- | --- | --- |
| Feedback (cycle / recurrence) | `CON` | `(T -> T*)` | `recursiveOverlap` | `T* -> T*` | `(T -> T*) recursiveOverlap (T* -> T*)` |
| Feedback (cycle / recurrence) | `ERR` | `N x d` | `onError(wait(d), reconnect)` | `T* -> T*` | `N x d onError(wait(d), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `ERR` | `C` | `onError(wait(dOrNotifier), reconnect)` | `T* -> T*` | `C onError(wait(dOrNotifier), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `ERR` | `(E* -> U*)` | `onError(waitFor(next), reconnect)` | `T* -> T*` | `(E* -> U*) onError(waitFor(next), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `LIF` | `N x d` | `onComplete(wait(d), reconnect)` | `T* -> T*` | `N x d onComplete(wait(d), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `LIF` | `C` | `onComplete(wait(dOrNotifier), reconnect)` | `T* -> T*` | `C onComplete(wait(dOrNotifier), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `LIF` | `(()* -> U*)` | `onComplete(waitFor(next), reconnect)` | `T* -> T*` | `(()* -> U*) onComplete(waitFor(next), reconnect) (T* -> T*)` |
| Feedback (cycle / recurrence) | `VAL~` | `(S x E -> S) x S x (S -> E*)` | `feedback` | `E* -> S* -> E*` | `(S x E -> S) x S x (S -> E*) feedback (E* -> S* -> E*)` |

<details>
<summary>Implementation cross-reference (in table-row order)</summary>

These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.

| Row | Candidate realization(s) | Record ID(s) |
| ---: | --- | --- |
| 1 | `expand` (operator) | `operator:expand` |
| 2 | `retry (delay)` (variant) | `variant:retry:18` |
| 3 | `retry` (operator) | `operator:retry` |
| 4 | `retryWhen` (operator) | `operator:retryWhen` |
| 5 | `repeat (delay)` (variant) | `variant:repeat:17` |
| 6 | `repeat` (operator) | `operator:repeat` |
| 7 | `repeatWhen` (operator) | `operator:repeatWhen` |
| 8 | `explicit Action/Model workflow` (pattern) | `pattern:feedback-loop` |

</details>

## 4. One canonical knowledge model

~~~text
rxjs-tdt / rxjs-vocabulary       -> topology, families, parameter roles
rxjs-55-strategies               -> primary and participating strategies
rxjs-tof / rxjs-rsn              -> essential types and policy expressions
                  matrix.json  -> generated six-column README
                               -> future filtered views and RKU mappings
~~~

The record IDs preserve API role (operator vs root function) and selected variant identity. Each record carries the principal policy description, source signature, family kind, strategy, participation and provenance. The JSON is canonical for RSM; the upstream repositories remain canonical for their respective vocabularies. A future update should reconcile changed source versions, not silently replace the semantics.

Regenerate and validate the README with `node render.mjs`. Check whether the checked-in README is current with `node render.mjs --check`. Node.js is sufficient; no dependencies or build tooling are required. The coverage check validates structural records and counts, not executable RxJS behavior.

## 5. Related projects and source provenance

- [hansschenker/rxjs-vocabulary/README.md](https://github.com/hansschenker/rxjs-vocabulary/blob/main/README.md) — imported content blob `3cb74aa0220252870074b28fba7f74faba279925`.
- [hansschenker/rxjs-55-strategies/strategies.json](https://github.com/hansschenker/rxjs-55-strategies/blob/main/strategies.json) — imported content blob `1c9f174d7e2b3b640fecfabb68268ba0c7be5afa`.
- [hansschenker/rxjs-tof/README.md](https://github.com/hansschenker/rxjs-tof/blob/main/README.md) — imported content blob `2085056aec0dce2af82f071170e57fc4cf002f36`.
- [hansschenker/rxjs-rsn/README.md](https://github.com/hansschenker/rxjs-rsn/blob/main/README.md) — imported content blob `c11165d96f6bfed6b9a74ff36cc523616df8716a`.
- [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt) — Typed Dataflow Topology.
- [rxjs-ops](https://github.com/hansschenker/rxjs-ops) — operator semantics.
- [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology) — semantic relationships.
- [rxjs-rag](https://github.com/hansschenker/rxjs-rag) — Reactive Knowledge Units.
- [rxjs-construction-engine](https://github.com/hansschenker/rxjs-construction-engine) — candidate selection and verified realization.

## Authors and acknowledgement

Hans Schenker — concept, direction and RxJS teaching research.

ChatGPT (OpenAI, GPT-6.2) — co-author and main contributor to the matrix synthesis, validation and documentation.

**The first five columns explain the computation. The sixth expresses it.**
