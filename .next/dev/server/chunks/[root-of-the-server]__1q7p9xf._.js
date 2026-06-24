module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/supabase.ts [api] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/pages/api/evaluation-items.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
// Mock data for development
const mockEvaluationItems = [
    {
        id: "item_1",
        name: "창의성",
        max_score: 30,
        order: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: "item_2",
        name: "기술력",
        max_score: 40,
        order: 2,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: "item_3",
        name: "완성도",
        max_score: 20,
        order: 3,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: "item_4",
        name: "발표력",
        max_score: 10,
        order: 4,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
];
async function handler(req, res) {
    const client = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["supabaseServer"];
    const hasSupa = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["isSupabaseConfigured"];
    if (!hasSupa && req.method !== "GET") {
        return res.status(503).json({
            error: "InternalServerError",
            message: "Supabase not configured. GET requests only in mock mode."
        });
    }
    try {
        switch(req.method){
            case "GET":
                return handleGet(client, res, hasSupa);
            case "POST":
                return handlePost(client, req.body, res);
            case "PUT":
                return handlePut(client, req.body, res);
            case "DELETE":
                return handleDelete(client, req.query.id, res);
            default:
                return res.status(405).json({
                    error: "InternalServerError",
                    message: "Method not allowed"
                });
        }
    } catch (error) {
        console.error("API Error:", error);
        return res.status(500).json({
            error: "InternalServerError",
            message: "일시적 오류가 발생했습니다. 잠시 후 다시 시도해주세요."
        });
    }
}
async function handleGet(client, res, hasSupa) {
    // Mock mode (no Supabase)
    if (!hasSupa) {
        const total_score = mockEvaluationItems.reduce((sum, item)=>sum + item.max_score, 0);
        return res.status(200).json({
            items: mockEvaluationItems,
            total_score
        });
    }
    const { data, error } = await client.from("evaluation_items").select("*").order("order");
    if (error) {
        return res.status(500).json({
            error: "InternalServerError",
            message: "Failed to fetch evaluation items"
        });
    }
    const total_score = (data || []).reduce((sum, item)=>sum + item.max_score, 0);
    return res.status(200).json({
        items: data || [],
        total_score
    });
}
async function handlePost(client, body, res) {
    // Validation
    if (!body.name || typeof body.max_score !== "number") {
        return res.status(400).json({
            error: "ValidationError",
            message: "name과 max_score는 필수입니다"
        });
    }
    if (body.max_score < 1 || body.max_score > 100) {
        return res.status(400).json({
            error: "ValidationError",
            message: "max_score는 1-100 사이여야 합니다",
            field: "max_score"
        });
    }
    const { data, error } = await client.from("evaluation_items").insert([
        {
            name: body.name,
            max_score: body.max_score,
            order: 0
        }
    ]).select();
    if (error) {
        return res.status(500).json({
            error: "InternalServerError",
            message: "Failed to create evaluation item"
        });
    }
    return res.status(201).json(data[0]);
}
async function handlePut(client, body, res) {
    const { id } = body;
    if (!id) {
        return res.status(400).json({
            error: "ValidationError",
            message: "id는 필수입니다"
        });
    }
    if (body.max_score !== undefined && (body.max_score < 1 || body.max_score > 100)) {
        return res.status(400).json({
            error: "ValidationError",
            message: "max_score는 1-100 사이여야 합니다",
            field: "max_score"
        });
    }
    const { data, error } = await client.from("evaluation_items").update({
        name: body.name,
        max_score: body.max_score,
        updated_at: new Date().toISOString()
    }).eq("id", id).select();
    if (error || !data || data.length === 0) {
        return res.status(404).json({
            error: "NotFoundError",
            message: "평가 항목을 찾을 수 없습니다"
        });
    }
    return res.status(200).json(data[0]);
}
async function handleDelete(client, id, res) {
    if (!id) {
        return res.status(400).json({
            error: "ValidationError",
            message: "id는 필수입니다"
        });
    }
    const { error } = await client.from("evaluation_items").delete().eq("id", id);
    if (error) {
        return res.status(404).json({
            error: "NotFoundError",
            message: "평가 항목을 찾을 수 없습니다"
        });
    }
    return res.status(200).json({
        success: true
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1q7p9xf._.js.map