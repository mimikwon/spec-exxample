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
"[project]/pages/api/admin/dashboard.ts [api] (ecmascript)", ((__turbopack_context__) => {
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
const mockDashboard = {
    teams_summary: [
        {
            team_id: "team_001",
            team_name: "팀A",
            average_score: 88.5,
            evaluator_count: 3,
            rank: 1
        },
        {
            team_id: "team_002",
            team_name: "팀B",
            average_score: 85.2,
            evaluator_count: 3,
            rank: 2
        },
        {
            team_id: "team_003",
            team_name: "팀C",
            average_score: 82.0,
            evaluator_count: 3,
            rank: 3
        },
        {
            team_id: "team_004",
            team_name: "팀D",
            average_score: 80.5,
            evaluator_count: 2,
            rank: 4
        },
        {
            team_id: "team_005",
            team_name: "팀E",
            average_score: 78.3,
            evaluator_count: 2,
            rank: 5
        }
    ],
    evaluator_progress: [
        {
            evaluator_id: "evaluator_01",
            evaluator_name: "심사위원1",
            completed_teams: [
                "team_001",
                "team_002",
                "team_003"
            ],
            remaining_teams: [
                "team_004",
                "team_005"
            ]
        },
        {
            evaluator_id: "evaluator_02",
            evaluator_name: "심사위원2",
            completed_teams: [
                "team_001",
                "team_002"
            ],
            remaining_teams: [
                "team_003",
                "team_004",
                "team_005"
            ]
        },
        {
            evaluator_id: "evaluator_03",
            evaluator_name: "심사위원3",
            completed_teams: [
                "team_001"
            ],
            remaining_teams: [
                "team_002",
                "team_003",
                "team_004",
                "team_005"
            ]
        }
    ],
    item_statistics: [
        {
            evaluation_item_id: "item_1",
            item_name: "창의성",
            average_score: 28.5,
            max_score: 30,
            highest_score: 30,
            lowest_score: 25
        },
        {
            evaluation_item_id: "item_2",
            item_name: "기술력",
            average_score: 38.2,
            max_score: 40,
            highest_score: 40,
            lowest_score: 35
        },
        {
            evaluation_item_id: "item_3",
            item_name: "완성도",
            average_score: 18.5,
            max_score: 20,
            highest_score: 20,
            lowest_score: 16
        },
        {
            evaluation_item_id: "item_4",
            item_name: "발표력",
            average_score: 8.8,
            max_score: 10,
            highest_score: 10,
            lowest_score: 8
        }
    ],
    total_teams: 5,
    total_evaluators: 3,
    last_updated: new Date().toISOString()
};
async function handler(req, res) {
    const client = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["supabaseServer"];
    const hasSupa = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["isSupabaseConfigured"];
    // Mock mode - return dummy data
    if (!hasSupa) {
        return res.status(200).json(mockDashboard);
    }
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "InternalServerError",
            message: "Method not allowed"
        });
    }
    try {
        // Fetch all teams
        const { data: teams } = await client.from("teams").select("*");
        const { data: items } = await client.from("evaluation_items").select("*");
        const { data: scores } = await client.from("scores").select("*");
        const { data: evaluators } = await client.from("scores").select("evaluator_id").distinct();
        const teamList = teams || [];
        const itemList = items || [];
        const scoreList = scores || [];
        const evaluatorList = evaluators || [];
        // Calculate teams summary (average scores and rankings)
        const teamScores = new Map();
        scoreList.forEach((score)=>{
            if (!teamScores.has(score.team_id)) {
                teamScores.set(score.team_id, []);
            }
            teamScores.get(score.team_id).push(score.score);
        });
        const teamsSummary = teamList.map((team)=>{
            const scores = teamScores.get(team.id) || [];
            const avgScore = scores.length > 0 ? scores.reduce((a, b)=>a + b, 0) / scores.length : 0;
            return {
                team_id: team.id,
                team_name: team.name,
                average_score: Math.round(avgScore * 100) / 100,
                evaluator_count: new Set(scoreList.filter((s)=>s.team_id === team.id).map((s)=>s.evaluator_id)).size
            };
        }).sort((a, b)=>b.average_score - a.average_score).map((team, index)=>({
                ...team,
                rank: index + 1
            }));
        // Calculate evaluator progress
        const evaluatorTeams = new Map();
        scoreList.forEach((score)=>{
            if (!evaluatorTeams.has(score.evaluator_id)) {
                evaluatorTeams.set(score.evaluator_id, new Set());
            }
            evaluatorTeams.get(score.evaluator_id).add(score.team_id);
        });
        const evaluatorProgress = evaluatorList.map((evaluator)=>{
            const completedTeams = Array.from(evaluatorTeams.get(evaluator.evaluator_id) || []);
            const remainingTeams = teamList.map((t)=>t.id).filter((teamId)=>!completedTeams.includes(teamId));
            return {
                evaluator_id: evaluator.evaluator_id,
                evaluator_name: `심사위원_${evaluator.evaluator_id.substring(0, 8)}`,
                completed_teams: completedTeams,
                remaining_teams: remainingTeams
            };
        });
        // Calculate item statistics
        const itemStats = new Map();
        scoreList.forEach((score)=>{
            if (!itemStats.has(score.evaluation_item_id)) {
                itemStats.set(score.evaluation_item_id, []);
            }
            itemStats.get(score.evaluation_item_id).push(score.score);
        });
        const itemStatistics = itemList.map((item)=>{
            const scores = itemStats.get(item.id) || [];
            const avgScore = scores.length > 0 ? scores.reduce((a, b)=>a + b, 0) / scores.length : 0;
            const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
            const lowestScore = scores.length > 0 ? Math.min(...scores) : 0;
            return {
                evaluation_item_id: item.id,
                item_name: item.name,
                average_score: Math.round(avgScore * 100) / 100,
                max_score: item.max_score,
                highest_score: highestScore,
                lowest_score: lowestScore
            };
        });
        return res.status(200).json({
            teams_summary: teamsSummary,
            evaluator_progress: evaluatorProgress,
            item_statistics: itemStatistics,
            total_teams: teamList.length,
            total_evaluators: evaluatorList.length,
            last_updated: new Date().toISOString()
        });
    } catch (error) {
        console.error("API Error:", error);
        return res.status(500).json({
            error: "InternalServerError",
            message: "일시적 오류가 발생했습니다."
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__18b57yo._.js.map