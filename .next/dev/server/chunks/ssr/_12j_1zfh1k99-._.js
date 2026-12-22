(()=>{"use strict";module.exports=["[project]/.next-internal/server/app/entrar/page/actions.mjs { ACTIONS_MODULE0 => \"[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "6060188e843acb0b0e720f89756bac039ab6dddcba",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$entrar$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["entrar"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$entrar$2f$page$2f$actions$2e$mjs__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$app$2f$entrar$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/entrar/page/actions.mjs { ACTIONS_MODULE0 => "[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$entrar$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)");
}),"[project]/.next-internal/server/app/entrar/page/actions.mjs { ACTIONS_MODULE0 => \"[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$entrar$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)");
;
}),"[project]/src/app/entrar/actions.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/* __next_internal_action_entry_do_not_use__ [{"6060188e843acb0b0e720f89756bac039ab6dddcba":{"name":"entrar"}},"src/app/entrar/actions.ts",""] */ __turbopack_context__.s([
    "entrar",
    ()=>entrar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cjmApi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cjmApi.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sessao$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sessao.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
async function entrar(_estado, formData) {
    const email = String(formData.get('email') ?? '').trim();
    const senha = String(formData.get('senha') ?? '');
    if (!email || !senha) return {
        erro: 'Informe e-mail e senha.',
        email
    };
    let resposta;
    try {
        resposta = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cjmApi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["postPublico"])('/auth/login', {
            email,
            senha
        });
    } catch  {
        return {
            erro: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cjmApi$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ERRO_CONEXAO"],
            email
        };
    }
    const { status, dados } = resposta;
    if (status !== 200 || !dados.token || !dados.usuario) {
        return {
            erro: dados.error ?? 'Não foi possível entrar. Tente novamente.',
            email
        };
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sessao$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gravarSessao"])(dados.token, dados.expira_em, dados.usuario);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/cliente');
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    entrar
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(entrar, "6060188e843acb0b0e720f89756bac039ab6dddcba", null);
}),"[project]/src/lib/cjmApi.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ERRO_CONEXAO",
    ()=>ERRO_CONEXAO,
    "postPublico",
    ()=>postPublico
]);
/**
 * Acesso à API do sisCJM (v1). Usar só no servidor: o token nunca vai para o navegador.
 * Documentação: rotas /auth/login, /auth/esqueci-senha e /auth/redefinir-senha.
 */ const BASE = (process.env.CJM_API_URL ?? 'https://sistema-cjm.vercel.app/api/v1').replace(/\/$/, '');
async function postPublico(caminho, corpo) {
    const res = await fetch(`${BASE}${caminho}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
        },
        body: JSON.stringify(corpo),
        cache: 'no-store'
    });
    let dados = {};
    try {
        dados = await res.json();
    } catch  {
    // resposta sem JSON (ex.: erro de infraestrutura)
    }
    return {
        status: res.status,
        dados
    };
}
const ERRO_CONEXAO = 'Não foi possível conectar ao sistema. Tente novamente em instantes.';
}),"[project]/src/lib/sessao.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "apagarSessao",
    ()=>apagarSessao,
    "gravarSessao",
    ()=>gravarSessao,
    "lerSessao",
    ()=>lerSessao
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
;
/**
 * Sessão do cliente guardada em cookies HttpOnly do próprio site.
 * O token Bearer da API fica aqui, fora do alcance do JavaScript do navegador,
 * e o cookie expira junto com o token (expira_em).
 */ const COOKIE_TOKEN = 'cjm_token';
const COOKIE_USUARIO = 'cjm_usuario';
const FORMATO_TOKEN = /^[a-f0-9]{64}$/;
const opcoes = (expira)=>({
        httpOnly: true,
        secure: ("TURBOPACK compile-time value", "development") === 'production',
        sameSite: 'lax',
        path: '/',
        expires: expira
    });
async function gravarSessao(token, expiraEm, usuario) {
    const expira = expiraEm ? new Date(expiraEm) : new Date(Date.now() + 24 * 60 * 60 * 1000);
    const loja = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    loja.set(COOKIE_TOKEN, token, opcoes(expira));
    loja.set(COOKIE_USUARIO, JSON.stringify(usuario), opcoes(expira));
}
async function lerSessao() {
    const loja = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const token = loja.get(COOKIE_TOKEN)?.value;
    const bruto = loja.get(COOKIE_USUARIO)?.value;
    if (!token || !FORMATO_TOKEN.test(token) || !bruto) return null;
    try {
        const usuario = JSON.parse(bruto);
        if (!usuario?.email) return null;
        return {
            token,
            usuario
        };
    } catch  {
        return null;
    }
}
async function apagarSessao() {
    const loja = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    loja.delete(COOKIE_TOKEN);
    loja.delete(COOKIE_USUARIO);
}
})];})()

//# sourceMappingURL=_12j_1zfh1k99-._.js.map