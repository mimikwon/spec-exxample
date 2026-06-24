module.exports = [
"[project]/lib/supabase.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "isSupabaseConfigured",
    ()=>isSupabaseConfigured,
    "supabaseClient",
    ()=>supabaseClient,
    "supabaseServer",
    ()=>supabaseServer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__ = __turbopack_context__.i("[externals]/@supabase/supabase-js [external] (@supabase/supabase-js, esm_import, [project]/node_modules/@supabase/supabase-js)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const hasSupabase = supabaseUrl && supabaseAnonKey;
if (!hasSupabase) {
    console.warn("[Supabase] Environment variables not configured. Using mock mode for development.");
}
const supabaseClient = hasSupabase ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__["createClient"])(supabaseUrl, supabaseAnonKey) : null;
const supabaseServer = ("TURBOPACK compile-time value", "undefined") === "undefined" && supabaseServiceKey && supabaseUrl ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$supabase$2f$supabase$2d$js__$5b$external$5d$__$2840$supabase$2f$supabase$2d$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$29$__["createClient"])(supabaseUrl, supabaseServiceKey) : null;
const isSupabaseConfigured = hasSupabase;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/hooks/useRealtime.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "useRealtimeSubscription",
    ()=>useRealtimeSubscription
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function useRealtimeSubscription(tables, onUpdate) {
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Skip if Supabase not configured
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] || !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["supabaseClient"]) {
            console.log("[Realtime] Supabase not configured. Skipping Realtime subscriptions.");
            return;
        }
        const subscriptions = tables.map((table)=>{
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["supabaseClient"].channel(`public:${table}`).on("postgres_changes", {
                event: "*",
                schema: "public",
                table
            }, (payload)=>{
                console.log(`[Realtime] ${table} updated:`, payload);
                onUpdate();
            }).on("error", (error)=>{
                console.error(`[Realtime] Error on ${table}:`, error);
            }).subscribe((status)=>{
                console.log(`[Realtime] ${table} subscription status:`, status);
            });
        });
        return ()=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["supabaseClient"]) {
                subscriptions.forEach((sub)=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["supabaseClient"].removeChannel(sub);
                });
            }
        };
    }, [
        tables,
        onUpdate
    ]);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/api.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apiDelete",
    ()=>apiDelete,
    "apiGet",
    ()=>apiGet,
    "apiPost",
    ()=>apiPost,
    "apiPut",
    ()=>apiPut,
    "fetchWithRetry",
    ()=>fetchWithRetry,
    "listenForOnlineStatusChange",
    ()=>listenForOnlineStatusChange,
    "saveOfflineRequest",
    ()=>saveOfflineRequest,
    "syncOfflineRequests",
    ()=>syncOfflineRequests
]);
const DEFAULT_RETRIES = 3;
const DEFAULT_RETRY_DELAY = 3000; // 3 seconds
async function fetchWithRetry(url, options = {}) {
    const { retries = DEFAULT_RETRIES, retryDelay = DEFAULT_RETRY_DELAY, onRetry, ...fetchOptions } = options;
    let lastError = null;
    for(let attempt = 0; attempt <= retries; attempt++){
        try {
            const response = await fetch(url, fetchOptions);
            if (!response.ok && response.status >= 500) {
                throw new Error(`Server error: ${response.status}`);
            }
            return response;
        } catch (error) {
            lastError = error instanceof Error ? error : new Error(String(error));
            if (attempt < retries) {
                console.warn(`[API] Request failed (attempt ${attempt + 1}/${retries + 1}):`, lastError.message);
                onRetry?.(attempt + 1, lastError);
                // Wait before retrying
                await new Promise((resolve)=>setTimeout(resolve, retryDelay));
            }
        }
    }
    throw lastError || new Error("Unknown error");
}
async function apiPost(url, body, options) {
    const response = await fetchWithRetry(url, {
        ...options,
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...options?.headers
        },
        body: JSON.stringify(body)
    });
    return response.json();
}
async function apiGet(url, options) {
    const response = await fetchWithRetry(url, {
        ...options,
        method: "GET"
    });
    return response.json();
}
async function apiPut(url, body, options) {
    const response = await fetchWithRetry(url, {
        ...options,
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            ...options?.headers
        },
        body: JSON.stringify(body)
    });
    return response.json();
}
async function apiDelete(url, options) {
    const response = await fetchWithRetry(url, {
        ...options,
        method: "DELETE"
    });
    return response.json();
}
// Local storage management for offline data
const OFFLINE_QUEUE_KEY = "offline_queue";
function saveOfflineRequest(url, method, body) {
    const request = {
        id: `${Date.now()}_${Math.random()}`,
        url,
        method,
        body,
        timestamp: Date.now(),
        retryCount: 0
    };
    const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]");
    queue.push(request);
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
    return request;
}
async function syncOfflineRequests() {
    const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]");
    if (queue.length === 0) return {
        synced: 0,
        failed: 0
    };
    let synced = 0;
    let failed = 0;
    for (const request of queue){
        try {
            if (request.method === "POST") {
                await apiPost(request.url, request.body);
            } else if (request.method === "PUT") {
                await apiPut(request.url, request.body);
            }
            synced++;
        } catch (error) {
            console.error(`Failed to sync request ${request.id}:`, error);
            failed++;
        }
    }
    if (synced > 0) {
        const remaining = queue.filter((_, index)=>index >= synced);
        localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
    }
    return {
        synced,
        failed
    };
}
function listenForOnlineStatusChange(onOnline, onOffline) {
    const handleOnline = ()=>{
        console.log("[Network] Online detected");
        onOnline();
    };
    const handleOffline = ()=>{
        console.log("[Network] Offline detected");
        onOffline();
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return ()=>{
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
    };
}
}),
"[project]/pages/evaluate.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>EvaluatorPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useRealtime$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/hooks/useRealtime.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useRealtime$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useRealtime$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function EvaluatorPage() {
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [teams, setTeams] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [selectedTeamId, setSelectedTeamId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [scores, setScores] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(new Map());
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [submitted, setSubmitted] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [evaluatorId, setEvaluatorId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [isOnline, setIsOnline] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [retryAttempt, setRetryAttempt] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [pendingSync, setPendingSync] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Realtime subscription for evaluation items
    const handleRealtimeUpdate = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchItems();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useRealtime$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useRealtimeSubscription"])([
        "evaluation_items"
    ], handleRealtimeUpdate);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Generate or retrieve evaluator ID
        const id = localStorage.getItem("evaluator_id") || generateId();
        localStorage.setItem("evaluator_id", id);
        setEvaluatorId(id);
        fetchData();
        // Listen for online status
        const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["listenForOnlineStatusChange"])(()=>{
            setIsOnline(true);
            handleOnline();
        }, ()=>{
            setIsOnline(false);
            setError("네트워크 연결이 끊어졌습니다. 이전 데이터는 로컬에 저장됩니다.");
        });
        return unsubscribe;
    }, []);
    const generateId = ()=>{
        return `evaluator_${Date.now()}`;
    };
    const fetchData = async ()=>{
        setLoading(true);
        try {
            await fetchItems();
            await fetchTeams();
        } catch (err) {
            console.error("Failed to fetch data:", err);
        } finally{
            setLoading(false);
        }
    };
    const fetchItems = async ()=>{
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["apiGet"])("/api/evaluation-items", {
                retries: 3,
                onRetry: (attempt)=>{
                    setRetryAttempt(attempt);
                }
            });
            if (!data.error) {
                setItems(data.items || []);
                const scoreMap = new Map();
                (data.items || []).forEach((item)=>{
                    scoreMap.set(item.id, 0);
                });
                setScores(scoreMap);
                setError(null);
                setRetryAttempt(0);
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : "평가 항목을 불러오는데 실패했습니다.";
            setError(message);
            console.error("Failed to fetch items:", err);
        }
    };
    const fetchTeams = async ()=>{
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["apiGet"])("/api/evaluation-items");
            // TODO: Fetch from dedicated teams API once available
            // For now, generate dummy teams
            setTeams([
                {
                    id: "team_001",
                    name: "팀A"
                },
                {
                    id: "team_002",
                    name: "팀B"
                },
                {
                    id: "team_003",
                    name: "팀C"
                },
                {
                    id: "team_004",
                    name: "팀D"
                },
                {
                    id: "team_005",
                    name: "팀E"
                }
            ]);
        } catch (err) {
            console.error("Failed to fetch teams:", err);
        }
    };
    const handleOnline = async ()=>{
        console.log("[Network] Attempting to sync offline data...");
        setPendingSync(true);
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["syncOfflineRequests"])();
            if (result.synced > 0) {
                setError(null);
                setSubmitted(true);
                setTimeout(()=>setSubmitted(false), 3000);
                alert(`${result.synced}개의 평가가 동기화되었습니다.`);
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : "동기화에 실패했습니다.";
            console.error("Sync failed:", message);
        } finally{
            setPendingSync(false);
        }
    };
    const handleScoreChange = (itemId, value)=>{
        const item = items.find((i)=>i.id === itemId);
        if (!item) return;
        const adjusted = Math.max(0, Math.min(value, item.max_score));
        setScores(new Map(scores.set(itemId, adjusted)));
    };
    const totalScore = Array.from(scores.values()).reduce((sum, score)=>sum + score, 0);
    const maxScore = items.reduce((sum, item)=>sum + item.max_score, 0);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError(null);
        if (!selectedTeamId) {
            setError("평가할 팀을 선택하세요.");
            return;
        }
        const scoreArray = items.map((item)=>({
                evaluation_item_id: item.id,
                score: scores.get(item.id) || 0
            }));
        const payload = {
            team_id: selectedTeamId,
            evaluator_id: evaluatorId,
            scores: scoreArray
        };
        setLoading(true);
        try {
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["apiPost"])("/api/scores", payload, {
                retries: 3,
                onRetry: (attempt)=>{
                    setRetryAttempt(attempt);
                }
            });
            if (response.error) {
                setError(response.message || "평가 저장에 실패했습니다.");
                return;
            }
            setSubmitted(true);
            setTimeout(()=>setSubmitted(false), 3000);
            setError(null);
            setRetryAttempt(0);
        } catch (err) {
            if (!isOnline) {
                // Save offline
                console.log("[Offline] Saving request to local storage...");
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["saveOfflineRequest"])("/api/scores", "POST", payload);
                setSubmitted(true);
                setError("네트워크가 연결되면 자동으로 동기화됩니다.");
                setTimeout(()=>setSubmitted(false), 3000);
            } else {
                const message = err instanceof Error ? err.message : "평가 저장에 실패했습니다.";
                setError(message);
                console.error("Failed to submit:", err);
            }
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-100",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "bg-white shadow",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto px-4 py-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                            className: "text-3xl font-bold text-gray-900",
                            children: "평가 입력"
                        }, void 0, false, {
                            fileName: "[project]/pages/evaluate.tsx",
                            lineNumber: 204,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 mt-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: `w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`
                                }, void 0, false, {
                                    fileName: "[project]/pages/evaluate.tsx",
                                    lineNumber: 206,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-gray-600",
                                    children: isOnline ? "온라인" : "오프라인"
                                }, void 0, false, {
                                    fileName: "[project]/pages/evaluate.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this),
                                pendingSync && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-blue-600",
                                    children: "동기화 중..."
                                }, void 0, false, {
                                    fileName: "[project]/pages/evaluate.tsx",
                                    lineNumber: 212,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/pages/evaluate.tsx",
                            lineNumber: 205,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/pages/evaluate.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/evaluate.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-4xl mx-auto px-4 py-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "bg-red-50 border border-red-200 rounded-lg p-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-red-800",
                        children: [
                            "⚠️ ",
                            error
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/evaluate.tsx",
                        lineNumber: 221,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/pages/evaluate.tsx",
                    lineNumber: 220,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/evaluate.tsx",
                lineNumber: 219,
                columnNumber: 9
            }, this),
            retryAttempt > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-4xl mx-auto px-4 py-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "bg-yellow-50 border border-yellow-200 rounded-lg p-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-yellow-800",
                        children: [
                            "🔄 재시도 중... (시도: ",
                            retryAttempt,
                            "/3)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/evaluate.tsx",
                        lineNumber: 229,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/pages/evaluate.tsx",
                    lineNumber: 228,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/evaluate.tsx",
                lineNumber: 227,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-4xl mx-auto px-4 py-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-lg shadow p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                children: "평가할 팀 선택"
                                            }, void 0, false, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 242,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                value: selectedTeamId,
                                                onChange: (e)=>setSelectedTeamId(e.target.value),
                                                disabled: loading || !isOnline,
                                                className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "-- 팀을 선택하세요 --"
                                                    }, void 0, false, {
                                                        fileName: "[project]/pages/evaluate.tsx",
                                                        lineNumber: 251,
                                                        columnNumber: 17
                                                    }, this),
                                                    teams.map((team)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                            value: team.id,
                                                            children: team.name
                                                        }, team.id, false, {
                                                            fileName: "[project]/pages/evaluate.tsx",
                                                            lineNumber: 253,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 245,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 241,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                                className: "text-lg font-semibold text-gray-900",
                                                children: "평가 항목"
                                            }, void 0, false, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 262,
                                                columnNumber: 15
                                            }, this),
                                            items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-center py-4 text-gray-500",
                                                children: "평가 항목을 불러오는 중..."
                                            }, void 0, false, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 264,
                                                columnNumber: 17
                                            }, this) : items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                            className: "w-32 text-sm font-medium text-gray-700",
                                                            children: item.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/pages/evaluate.tsx",
                                                            lineNumber: 270,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                            type: "number",
                                                            min: "0",
                                                            max: item.max_score,
                                                            value: scores.get(item.id) || 0,
                                                            onChange: (e)=>handleScoreChange(item.id, parseInt(e.target.value) || 0),
                                                            disabled: loading || !isOnline,
                                                            className: "w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/pages/evaluate.tsx",
                                                            lineNumber: 273,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                            className: "text-sm text-gray-600",
                                                            children: [
                                                                "/ ",
                                                                item.max_score,
                                                                "점"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/pages/evaluate.tsx",
                                                            lineNumber: 284,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, item.id, true, {
                                                    fileName: "[project]/pages/evaluate.tsx",
                                                    lineNumber: 269,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 261,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "p-4 bg-blue-50 rounded-lg border border-blue-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-lg font-bold text-blue-900",
                                            children: [
                                                "💰 총점: ",
                                                totalScore,
                                                " / ",
                                                maxScore,
                                                "점"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/pages/evaluate.tsx",
                                            lineNumber: 292,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 291,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex gap-3 pt-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: loading || !selectedTeamId,
                                                className: "flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition",
                                                children: loading ? "저장 중..." : isOnline ? "저장하기" : "오프라인 저장"
                                            }, void 0, false, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 299,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "reset",
                                                disabled: loading,
                                                className: "px-6 py-3 bg-gray-300 text-gray-900 font-medium rounded-lg hover:bg-gray-400 disabled:opacity-50 transition",
                                                children: "초기화"
                                            }, void 0, false, {
                                                fileName: "[project]/pages/evaluate.tsx",
                                                lineNumber: 306,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 298,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/pages/evaluate.tsx",
                                lineNumber: 239,
                                columnNumber: 11
                            }, this),
                            submitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "mt-4 p-4 bg-green-50 border border-green-200 rounded-lg",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-green-800 font-medium",
                                    children: [
                                        "✓ 평가가 ",
                                        isOnline ? "저장" : "로컬 저장",
                                        "되었습니다!"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/evaluate.tsx",
                                    lineNumber: 319,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/pages/evaluate.tsx",
                                lineNumber: 318,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/evaluate.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-blue-900 mb-2",
                                children: "📌 평가 안내"
                            }, void 0, false, {
                                fileName: "[project]/pages/evaluate.tsx",
                                lineNumber: 328,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "text-sm text-blue-800 space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• 평가할 팀을 먼저 선택해주세요."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• 각 항목의 점수 범위 내에서 입력할 수 있습니다."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 331,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• 범위를 초과하면 자동으로 조정됩니다."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 332,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• [저장하기]를 눌러 평가를 제출하세요."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 333,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• 네트워크가 끊어지면 로컬에 저장되고 복구 후 자동 동기화됩니다."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 334,
                                        columnNumber: 13
                                    }, this),
                                    !isOnline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: "• 현재 오프라인 상태입니다. 네트워크 복구 시 자동 동기화됩니다."
                                    }, void 0, false, {
                                        fileName: "[project]/pages/evaluate.tsx",
                                        lineNumber: 335,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/pages/evaluate.tsx",
                                lineNumber: 329,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/evaluate.tsx",
                        lineNumber: 327,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/evaluate.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/evaluate.tsx",
        lineNumber: 200,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0x_1aoi._.js.map