(()=>{"use strict";module.exports=["[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),"[project]/src/components/NotebookCodigo.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NotebookCodigo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const CARACTERES = '0123456789abcdefABCDEF{}()[]<>=+-*/;:#$&_.';
const MAX_LINHAS = 7;
const TAMANHO_FONTE = 7;
const LARGURA_CARACTERE = TAMANHO_FONTE * 0.6; // fonte monoespaçada
const X_INICIAL = 16;
const sortear = ()=>CARACTERES[Math.floor(Math.random() * CARACTERES.length)];
const tamanhoLinha = ()=>6 + Math.floor(Math.random() * 11); // 6 a 16 caracteres
function linhaAleatoria(tamanho) {
    let s = '';
    for(let i = 0; i < tamanho; i++)s += i > 1 && Math.random() < 0.15 ? ' ' : sortear();
    return s;
}
function NotebookCodigo() {
    const [estado, setEstado] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        linhas: [
            ''
        ],
        alvo: 12
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const linhas = Array.from({
                length: MAX_LINHAS
            }, ()=>linhaAleatoria(tamanhoLinha()));
            const id = setTimeout(()=>setEstado({
                    linhas,
                    alvo: 0
                }), 0);
            return ()=>clearTimeout(id);
        }
        const id = setInterval(()=>{
            setEstado(({ linhas, alvo })=>{
                const atual = linhas[linhas.length - 1];
                if (atual.length < alvo) {
                    const c = atual.length > 1 && Math.random() < 0.15 ? ' ' : sortear();
                    return {
                        linhas: [
                            ...linhas.slice(0, -1),
                            atual + c
                        ],
                        alvo
                    };
                }
                const novas = [
                    ...linhas,
                    ''
                ];
                return {
                    linhas: novas.slice(-MAX_LINHAS),
                    alvo: tamanhoLinha()
                };
            });
        }, 85);
        return ()=>clearInterval(id);
    }, []);
    const { linhas } = estado;
    const ultima = linhas.length - 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            linhas.map((linha, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: X_INICIAL,
                    y: 16 + i * 11,
                    fontSize: TAMANHO_FONTE,
                    className: "fx-terminal",
                    xmlSpace: "preserve",
                    children: linha
                }, i, false, {
                    fileName: "[project]/src/components/NotebookCodigo.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: X_INICIAL + linhas[ultima].length * LARGURA_CARACTERE + 0.5,
                y: 16 + ultima * 11 - TAMANHO_FONTE + 1,
                width: LARGURA_CARACTERE,
                height: TAMANHO_FONTE,
                className: "fx-cursor"
            }, void 0, false, {
                fileName: "[project]/src/components/NotebookCodigo.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/NotebookCodigo.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/RelogioSvg.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RelogioSvg
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function assinar(avisar) {
    const id = setInterval(avisar, 1000);
    return ()=>clearInterval(id);
}
const horaAtual = ()=>new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'America/Sao_Paulo'
    });
function RelogioSvg({ x, y, tamanho }) {
    const hora = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(assinar, horaAtual, ()=>'--:--');
    const [hh, mm] = hora.split(':');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
        x: x,
        y: y,
        fontSize: tamanho,
        className: "fx-digitos",
        textAnchor: "middle",
        children: [
            hh,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tspan", {
                className: "fx-piscar",
                children: ":"
            }, void 0, false, {
                fileName: "[project]/src/components/RelogioSvg.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            mm
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/RelogioSvg.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=_1wdhq3ga_zds-._.js.map