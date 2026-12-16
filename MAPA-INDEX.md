<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **12.586 linhas** e **790 KB** — ler o arquivo inteiro custa ~231 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

**Como usar:** ache o nome aqui, pegue a linha, e abra só o trecho (`sed -n '1200,1260p' index.html`). Nunca leia o arquivo inteiro para localizar algo.

**O que este mapa NÃO faz:** ele não diz o que o código faz. Decidir pelo mapa sem abrir a função é pior que deduzir a partir do código — é deduzir sem nem ter lido.

| | |
|---|---|
| Funções | 562 |
| Estado de topo (`const`/`let`) | 175 |
| Elementos com `id` | 163 |
| Classes CSS | 341 |
| Seções do arquivo | 23 |

## Seções, na ordem do arquivo

`LOGIN / SPLASH` 67 · `SPLASH DE ENTRADA + LOGO OFICIAL` 69 · `APP SHELL` 96 · `COMPONENTES` 155
`ÍCONES SVG (Feather-style, contorno)` 309 · `BARRA DE NAVEGAÇÃO — DESKTOP (rail vertical à esquerda)` 314
`DESKTOP LIMPO: esconde a rail lateral, sidebar única` 334 · `BARRA DE NAVEGAÇÃO — MOBILE (inferior fixa)` 367
`MODO MOBILE FORÇADO (toggle no desktop)` 390 · `BOAS-VINDAS + DASHBOARD CENTRAL` 433
`VRF — painel do gestor` 538 · `VRF — checklist do prestador` 605
`TUTORIAL GUIADO (coach-marks/spotlight) — Story 17` 943 · `VRF — estrutura de dados de obra` 4990
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 5535 · `DASHBOARD` 6255 · `ORDENS` 6396
`CLIENTES` 6451 · `MANUTENÇÕES` 6540 · `MAPA` 6571 · `SPLITS` 6639 · `VRF (placeholder pra integração)` 6667
`CONFIG` 7919

## Funções, agrupadas pela seção onde vivem

**TUTORIAL GUIADO (coach-marks/spotlight) — Story 17**

`ramoTemVRF` 1266 · `_idbAbrir` 1342 · `_idbTx` 1357 · `idbGravarFoto` 1371 · `idbLerFoto` 1374
`idbApagarFoto` 1377 · `idbTodasAsChaves` 1380 · `espacoDoAparelho` 1385 · `_ehReferenciaDeFoto` 1417
`_cachePor` 1427 · `_opsEmVooTotal` 1453 · `_opEmVooNome` 1454 · `_abrirOp` 1455 · `_fecharOp` 1456
`_emVoo` 1463 · `guardarFotoNoAparelho` 1482 · `fotoBytes` 1494 · `imgFoto` 1524 · `_pintarUma` 1535
`pintarFotos` 1570 · `ligarPintorDeFotos` 1575 · `_bytesDe` 1594 · `_nomeAmigavel` 1634 · `_nomeDoAndar` 1639
`_semNuvem` 1652 · `_vigiarConexao` 1662 · `_atualizarAlertaSync` 1669 · `_docDoAndar` 1763
`_ehDocDeFotos` 1764 · `_fotoOSDoc` 1778 · `_camposFotoOS` 1786 · `_separarFotosOS` 1799
`_resolverFotosOS` 1826 · `_valorFotoDe` 1876 · `_preservarFotosNoMerge` 1895 · `_reancorarConversoesOS` 1949
`migrarFotosParaOArmazem` 1968 · `migrarFotosObraETarefaParaOArmazem` 2018 · `_fotosJaEnviadas` 2072
`_esquecerEnvio` 2078 · `_marcarFotoEnviada` 2087 · `_idFotoPorConteudo` 2112 · `_idFotoObra` 2121
`_ehDocFotoObra` 2122 · `_ehFotoDeVerdade` 2125 · `_separarFotosAndar` 2128 · `_resolverFotosAndar` 2153
`_apagarAndarNaNuvem` 2222 · `_migracaoFotosPendente` 2250 · `_marcarMigracaoFotos` 2253
`_idFotoTarefa` 2276 · `_ehDocFotoTarefa` 2277 · `_chaveFotoTarefa` 2281 · `_readicionarFotoTarefa` 2300
`_separarFotosTarefa` 2317 · `_resolverFotosTarefa` 2347 · `_preservarFotosTarefaNoMerge` 2414
`_mesclarAndar` 2476 · `_saveTouch` 2502 · `_pendDe` 2512 · `_temPend` 2513 · `_arr` 2515 · `_obj` 2516
`_porId` 2517 · `_setLocalQuiet` 2520 · `_anotarPendentes` 2539 · `_detectarMudancasNaoVistas` 2572
`_marcarAlteracaoLocal` 2583 · `_ehErroDeCota` 2595 · `_fecharAvisoMemoria` 2608 · `_avisarMemoriaCheia` 2609
`_testInterceptor` 2680 · `_startPolling` 2696 · `fbInit` 2723 · `_resolverWorkspace` 2774
`_cacheWorkspace` 2815 · `_lerCacheWorkspace` 2818 · `_aplicarSessaoResolvida` 2826 · `_mostrarBoxLogin` 2871
`mostrarLogin` 2876 · `mostrarCadastroEmpresa` 2877 · `mostrarPrestadorBox` 2878
`mostrarRecuperarSenha` 2881 · `enviarRecuperacaoSenha` 2901 · `_mostrarSemAcesso` 2941
`_mostrarUidManual` 2952 · `_mostrarPendente` 2957 · `_tentarNovamenteAcesso` 2964 · `_sairSemAcesso` 2973
`_slugify` 2978 · `_gerarSufixoWs` 2988 · `_ramoCustomInvalido` 3009 · `_mensagemErroAuth` 3019
`cadastrarEmpresa` 3030 · `prestadorEntrar` 3124 · `_consumirConviteTecnico` 3171 · `fbPush` 3236
`_gravarMesclado` 3248 · `_nomeDoUid` 3308 · `_guardarPosicaoDeUid` 3335 · `_semVazios` 3341
`_meuCorpoPosicao` 3348 · `_supremaciaPorUid` 3373 · `_remontarPosicoes` 3391
`_agendarEnvioDaMinhaPosicao` 3440 · `_aplicarPosicaoDeUid` 3453 · `_limparEstadoDePosicao` 3462
`_registrarFalhaPosicao` 3477 · `_pushMinhaPosicao` 3504 · `_pullPosicoes` 3583
`_retentarLeituraPosicoes` 3604 · `_pushFotosPorAndar` 3614 · `_confirmarEnvioAndar` 3728
`_pushOSSemFotos` 3742 · `_pushTarefasSemFotos` 3815 · `_doPush` 3910 · `_doPushAgora` 3917
`_mergeLista` 3996 · `_mergeItens` 4011 · `_mergeLeafs` 4035 · `_confirmarEnvio` 4054 · `_mergeMapa` 4086
`_reancorarExecOS` 4104 · `_execucaoAberta` 4113 · `_aplicarNaMemoria` 4116 · `_ehChaveDeSync` 4160
`_aplicarShardFotos` 4166 · `_aplicarLegadoFotos` 4198 · `_limparPubVazados` 4223 · `_naFilaSync` 4247
`_aplicarOSComFotos` 4259 · `_aplicarListaOS` 4269 · `_aplicarTarefasComFotos` 4291 · `fbApply` 4313
`fbOnRemoteChange` 4399 · `fbStartListeners` 4469 · `_vigiarMembership` 4528 · `_remoteMs` 4543
`fbStopListeners` 4549 · `fbPullAll` 4552 · `fbSeedFromLocal` 4571 · `initSync` 4606 · `_semAutenticacao` 4635
`_voltarAoLogin` 4668 · `fbBoot` 4678 · `fbLog` 4691 · `renderDiagTamanhos` 4702 · `renderDiagAparelho` 4785
`renderDebugLogs` 4829 · `syncManual` 4842 · `saveTecnicos` 4906 · `nomesTecnicos` 4907 · `getTecnico` 4908
`avatarDoTecnico` 4920 · `setMeuAvatar` 4921 · `svgIco` 4979

**VRF — estrutura de dados de obra**

`saveVrfFasesConfig` 5014 · `_garantirVrfFasesConfig` 5015 · `vrfFasesAtuais` 5021
`vrfTotalEtapasAtuais` 5024 · `vrfObraAtual` 5043 · `vrfResolverObraAtual` 5049 · `_vrfPertenceObra` 5066
`_vrfPertenceObraAtual` 5067 · `_novoIdAndar` 5070 · `_novoIdObra` 5071 · `vrfObrasDoTecnico` 5092
`vrfObrasPermitidas` 5098 · `vrfTemAtividadeObras` 5105 · `vrfProgGeralObras` 5108
`_vrfResumoDashObras` 5113 · `registrarHistoricoLocalizacao` 5132 · `saveTarefas` 5147 · `saveLive` 5149
`saveVrfFotosMeta` 5151 · `vrfFotoPrestador` 5152 · `vrfMissaoAndar` 5168 · `vrfMissaoTotal` 5169
`vrfMissaoInclui` 5170 · `saveVrfObra` 5172 · `saveVrfProgresso` 5173 · `saveVrfFotos` 5174
`saveVrfNotas` 5175 · `vrfProgAndar` 5178 · `vrfProgObra` 5187 · `vrfProgGeral` 5197 · `vrfProgFase` 5198
`vrfCorProg` 5204 · `saveChecklistConfig` 5265 · `_fallbackChecklistRamo` 5275 · `ehManutencao` 5281
`checklistDoTipo` 5282 · `corrigirChecklistSeVazio` 5290 · `savePrecoConfig` 5339 · `_fallbackPrecoRamo` 5346
`_garantirPrecoConfig` 5353 · `_precoCfgExibicao` 5357 · `_normTipo` 5360 · `valorDoTipo` 5365
`_moduloDefaultParaRamo` 5383 · `saveModuloConfig` 5388 · `_fallbackModuloRamo` 5391
`_garantirModuloConfig` 5397 · `moduloSplitAtual` 5404 · `_aplicarModuloVocabulario` 5411 · `saveOS` 5441
`saveClientes` 5442 · `saveManut` 5443 · `saveSettings` 5444 · `saveSession` 5445 · `saveFinanceiroNotas` 5446
`fazerLogin` 5452 · `entrarApp` 5467

**HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento**

`renderTecnicoHome` 5536 · `injetarIcones` 5633 · `getNavItems` 5645 · `montarNavbar` 5686
`montarFloatMenu` 5701 · `floatMenuNav` 5712 · `toggleFloatMenu` 5718 · `_encerrarPorAcessoRemovido` 5732
`logout` 5752 · `compartilharApp` 5775 · `abrirAvaliarApp` 5829 · `_renderAvalNotas` 5849
`_setAvalNota` 5854 · `enviarFeedbackApp` 5859 · `nav` 5903 · `ajustarNavbarContexto` 5924
`openSidebar` 5933 · `closeSidebar` 5934 · `setView` 5937 · `toast` 5957 · `fmtDate` 5967 · `fmtMoeda` 5968
`_parseMoeda` 5974 · `escapeHtml` 5999 · `escJsAttr` 6009 · `_ehHostDeMapa` 6019 · `_podarFimDaUrl` 6041
`urlDeMapaNoTexto` 6054 · `abrirMapaDaOS` 6075 · `_btnMapaOS` 6102 · `hoje` 6106 · `openLightbox` 6110
`toggleChkFoto` 6122 · `closeLightbox` 6128 · `updateDate` 6129 · `statusReal` 6130 · `etapaAtual` 6131
`aplicarMenuTecnico` 6145 · `_renderViewConteudo` 6158 · `renderView` 6236 · `atualizarBadges` 6241

**DASHBOARD**

`vrfTemAtividade` 6258 · `_vrfResumoDash` 6264 · `renderBemVindoGestor` 6267 · `cardVRFdash` 6297
`renderDashboard` 6318 · `renderEquipeMini` 6371 · `renderManutMini` 6383

**ORDENS**

`renderOrdens` 6397 · `setFilter` 6409 · `renderOSGrid` 6411 · `osCardHTML` 6424

**CLIENTES**

`renderClientes` 6452

**MANUTENÇÕES**

`renderManutencoes` 6541 · `manutCardHTML` 6553

**MAPA**

`renderMapa` 6572 · `renderHistoricoLocalizacao` 6608 · `_histLocToggle` 6637

**SPLITS**

`renderSplits` 6640

**VRF (placeholder pra integração)**

`renderVRF` 6668 · `vrfCheckinHoje` 6675 · `vrfCardCheckin` 6679 · `vrfFazerCheckin` 6699
`vrfSalvarCheckin` 6718 · `renderVRFtecnico` 6735 · `vrfMissaoProgresso` 6795 · `vrfSetTab` 6804
`vrfRenderMissaoPainel` 6813 · `vrfRenderAndarPainel` 6858 · `vrfToggleTec` 6911 · `vrfAtualizarTabs` 6923
`vrfAbrirCamera` 6937 · `_assinaturaComprimida` 6948 · `vrfComprimirImagem` 6976 · `vrfSetupCamera` 7037
`vrfAbrirNota` 7079 · `vrfSalvarNota` 7091 · `vrfVerFoto` 7102 · `vrfExcluirFoto` 7115
`vrfEnviarRelatorio` 7125 · `renderVRFgestor` 7134 · `renderVRFobras` 7220 · `renderVRFsemAcesso` 7248
`vrfNovaObraModal` 7252 · `vrfCriarObra` 7264 · `vrfSelecionarObra` 7286 · `renderVRFandares` 7297
`renderVRFrelatorios` 7331 · `renderVRFmapa` 7348 · `initVRFmapa` 7371 · `vrfCentralizarMapa` 7399
`renderVRFfotos` 7404 · `vrfVerFotoDetalhe` 7441 · `vrfMissaoResumo` 7463 · `vrfConfigObra` 7482
`vrfAddAndar` 7504 · `vrfRemoverAndar` 7508 · `vrfRenomearAndar` 7520 · `vrfSalvarObra` 7521
`vrfConfigMissao` 7535 · `vrfMissaoTab` 7555 · `vrfRenderMissaoSteps` 7560 · `vrfToggleMissao` 7579
`vrfSalvarMissao` 7593 · `vrfAbrirAndar` 7600 · `vrfToggleEtapa` 7645 · `carregarJsPDF` 7656
`exportarPDFos` 7674 · `gerarPDFos` 7684 · `vrfExportarPDF` 7795 · `gerarPDFandar` 7808

**CONFIG**

`renderConfig` 7920 · `toggleSet` 7996 · `setField` 7997 · `_templateRamoFallback` 8012
`_garantirChecklistConfig` 8020 · `_checklistCfgExibicao` 8024 · `renderChecklistConfig` 8027
`editarItemChecklist` 8046 · `removerItemChecklist` 8057 · `adicionarItemChecklist` 8066
`renderModuloConfig` 8087 · `salvarModuloConfig` 8095 · `renderVrfFasesConfig` 8120 · `editarEtapaVrf` 8142
`removerEtapaVrf` 8158 · `adicionarEtapaVrf` 8192 · `renderPrecoConfig` 8213 · `editarPrecoCategoria` 8230
`removerPrecoCategoria` 8241 · `adicionarPrecoCategoria` 8248 · `setFinanceiroPeriodo` 8273
`_dentroDoPeriodo` 8274 · `_rotuloPeriodo` 8285 · `financeiroResumo` 8289 · `renderFinanceiroHierarquia` 8306
`renderFinanceiroNotas` 8340 · `removerNotaFinanceira` 8361 · `adicionarNotaFinanceira` 8372
`renderFinanceiro` 8391 · `_reconciliarEquipe` 8426 · `renderEquipeConfig` 8471 · `openModalTecnico` 8506
`_vincularAcessoTecnico` 8565 · `_gerarCodigoConvite` 8586 · `_conviteExpirado` 8608
`gerarConviteTecnico` 8612 · `revogarConviteTecnico` 8658 · `_revogarConviteSeExistir` 8686
`_mostrarModalConvite` 8703 · `_copiarConviteCodigo` 8725 · `_atualizarNomeMembro` 8744
`_renomearTecnicoEmDados` 8765 · `salvarTecnico` 8783 · `removerTecnico` 8846 · `toggleModuloTec` 8889
`toggleObraTec` 8916 · `emptyState` 8933 · `diasAte` 8934 · `getTecnicoLoc` 8935 · `showModal` 8940
`closeModal` 8946 · `_temTourVisto` 9074 · `_gravarTourVisto` 9083 · `_temTourViewVisto` 9094
`_gravarTourViewVisto` 9100 · `_tourAlvoCandidatos` 9123 · `_tourElExiste` 9127
`_tourAdiarReposicaoAposAbrirSidebar` 9143 · `_tourAdiarReposicaoAposAbrirFloatMenu` 9160
`_tourElVisivel` 9180 · `_tourExisteProximoVisivel` 9211 · `_tourExisteAnteriorVisivel` 9215
`_tourIniciar` 9220 · `_tourIniciarView` 9231 · `_tourEntrarView` 9248 · `_tourAvancar` 9266
`_tourMostrarPasso` 9275 · `_tourReposicionar` 9322 · `_tourFechar` 9348 · `openModalOS` 9372 · `criarOS` 9398
`_selectTecnicoReatribuir` 9442 · `reatribuirOS` 9457 · `openDetalhe` 9468 · `salvarNota` 9559
`salvarValorOS` 9563 · `excluirOS` 9574 · `revisarOS` 9575 · `openModalManut` 9578 · `criarManut` 9603
`salvarManutEdicao` 9626 · `_reofereceAgenda` 9657 · `openModalManutEdit` 9676 · `excluirManut` 9713
`concluirManut` 9714 · `criarOSdeManut` 9725 · `agendarProximaManut` 9730 · `_clienteUniao` 9737
`_normNome` 9754 · `_clienteNomeEmUso` 9765 · `_clienteGrafias` 9781 · `_clienteNomeEmUsoAoCriar` 9803
`openModalCliente` 9820 · `_clienteContagem` 9838 · `_confirmarFusaoCliente` 9848 · `_avisarFalhaCliente` 9864
`_aplicarCliente` 9894 · `criarCliente` 9977 · `_clienteFixado` 10029 · `menuCliente` 10033
`selecionarVariosClientes` 10081 · `excluirCliente` 10092 · `fixarCliente` 10134
`openHistoricoCliente` 10175 · `abrirGoogleAgenda` 10204 · `_painelMapaConteudoHtml` 10228
`_renderPainelMapa` 10253 · `abrirPainelMapa` 10270 · `fecharPainelMapa` 10276
`toggleColapsoPainelMapa` 10277 · `_carregarAvatarSvg` 10283 · `_avatarMarkerHtml` 10300 · `initMapa` 10310
`atualizarMarcadores` 10320 · `loadLeaflet` 10402 · `renderTecnicoApp` 10423 · `meuAvatarBtnLabel` 10450
`abrirEscolhaAvatar` 10453 · `escolherMeuAvatar` 10470 · `secTec` 10477 · `afterTecnicoRender` 10490
`_temConsentimentoGPS` 10510 · `_gravarConsentimentoGPS` 10519 · `_distM` 10527 · `ultimoCheckinHojeTs` 10535
`meuLive` 10559 · `liveAtivo` 10560 · `liveRestanteMs` 10561 · `fmtDuracaoMs` 10562 · `toggleGPS` 10568
`toggleLive` 10569 · `_mostrarConsentimentoGPS` 10576 · `_confirmarConsentimentoGPS` 10589
`iniciarLive` 10596 · `pararLive` 10631 · `_ligarWatchLive` 10643 · `liveRegistrarPonto` 10652
`_pedirWakeLock` 10676 · `_soltarWakeLock` 10684 · `_ligarGuardaLive` 10690 · `retomarLiveSePreciso` 10701
`salvarPosicao` 10718 · `msgErroGPS` 10724 · `updateGPSLabel` 10732 · `liveBlocoHTML` 10740
`getExecTarefa` 10761 · `renderTarefas` 10764 · `renderTarefasGestor` 10769 · `openModalTarefa` 10799
`salvarTarefa` 10818 · `excluirTarefa` 10835 · `verTarefaDetalhe` 10842 · `renderTarefasTecnico` 10865
`abrirTarefa` 10891 · `voltarTarefa` 10892 · `rerenderTarefaExec` 10893 · `renderExecTarefa` 10895
`setupTarefaCam` 10937 · `tarefaRemoverFoto` 10977 · `tarefaSalvarNota` 10990 · `tarefaCheckin` 10998
`tarefaFinalizarCheckin` 11020 · `abrirMapaCoord` 11039 · `tarefaCheckinHoje` 11062 · `concluirTarefa` 11067
`_lembrarExecucao` 11088 · `_esquecerExecucao` 11092 · `_retomarExecucaoSePreciso` 11096
`abrirExecucao` 11108 · `renderExecucao` 11118 · `switchEquipTab` 11172 · `updEquip` 11193
`onEquipFoto` 11194 · `renderChecklistExec` 11220 · `toggleCheck` 11248 · `onCheckFoto` 11257
`execCheckin` 11272 · `finalizarCheckin` 11294 · `initSigCanvas` 11304 · `limparSig` 11316
`_pendenciasParaConcluir` 11322 · `verificarConcluir` 11346 · `execConcluir` 11361 · `saveExecOS` 11379
`voltarExec` 11380 · `renderManutTecnico` 11383 · `startNotifChecker` 11405 · `checkManutencoes` 11431
`notificarNavegador` 11449 · `enviarEmailManut` 11456 · `enviarSMSManut` 11457 · `agendarLonge` 11477
`cancelarLonge` 11486 · `_pubToken` 11490 · `pubURL` 11497 · `_thumbKey` 11498 · `_thumb` 11503
`pubPayloadOS` 11527 · `pubPayloadObra` 11557 · `publicarAcompanhamento` 11614 · `_precisaNovoToken` 11639
`gerarLinkOS` 11645 · `conferirLinkNoServidor` 11665 · `gerarLinkObra` 11683 · `abrirModalLink` 11693
`revogarLink` 11761 · `emitirEnderecoNovo` 11784 · `marcarLinkEnviado` 11807 · `copiarLinkPub` 11816
`agendarRepublicacao` 11836 · `republicarAtivos` 11841 · `_pubRotaToken` 11864 · `_mostrarLinkAntigo` 11872
`iniciarModoPublico` 11891 · `_pubOuvirToken` 11913 · `renderPublicoErro` 11955 · `_pubStatusLbl` 11959
`renderPublico` 11962 · `pubZoom` 12022 · `_lerMarcaRecarga` 12118 · `_marcarRecarga` 12133
`_campoComTextoNaoSalvo` 12150 · `_porQueNaoRecarregarAgora` 12166 · `_recarregarQuandoSeguro` 12216
`_motivoParaPessoa` 12266 · `_pedidoDaFaixa` 12284 · `_logFaixa` 12292 · `_recarregarPorFaltaDeNuvem` 12306
`_tentarDeNovoPelaFaixa` 12338 · `_acenderFaixaVersao` 12368 · `_desenharIconeVersao` 12389
`_medirAvisoVersao` 12404 · `_mostrarMotivoVersao` 12424 · `_devolverBotaoAtualizar` 12433
`_esperarResolve` 12449 · `_apressarAtualizacao` 12463 · `_avisarVersaoNova` 12499
`_avisarVersaoVelhaPorErro` 12512

## Estado de topo de arquivo

`firebaseConfig` 1239 · `fbApp` 1249 · `WORKSPACE` 1250 · `WORKSPACE_RAMO` 1251 · `WORKSPACE_NOME` 1252
`_signupInProgress` 1253 · `SYNC_KEYS` 1269 · `POSICAO_KEYS` 1315 · `KEYS_VIGIADAS` 1316 · `_quietWrite` 1319
`_bootDone` 1320 · `_lastPushKey` 1321 · `_snapshot` 1322 · `IDB_NOME` 1340 · `_idbConn` 1341
`FOTO_CACHE_MAX` 1425 · `_fotoCache` 1426 · `_opsEmVoo` 1452 · `_pintorLigado` 1534 · `DOC_LIMITE_BYTES` 1592
`DOC_ALERTA_BYTES` 1593 · `_falhasEnvio` 1598 · `_falhasLeitura` 1603 · `_chavesQuaseCheias` 1604
`_versaoNovaDisponivel` 1608 · `NOMES_DOC` 1611 · `_rondaNuvem` 1661 · `ITEM_LISTS` 1747 · `LEAF_MAPS` 1749
`CHAVE_FOTOS` 1759 · `FOTOS_PREFIXO` 1762 · `FOTO_OS_PREFIXO` 1777 · `MIGR_IDB_CHAVE` 1934
`MIGR_IDB_OT_CHAVE` 2017 · `FOTO_OBRA_PREFIXO` 2106 · `MIGR_FOTOS_CHAVE` 2249 · `FOTO_TAREFA_PREFIXO` 2275
`SEP` 2491 · `_pend` 2496 · `_localTouch` 2497 · `PUB_KEYS` 2590 · `_avisoMemoriaAberto` 2607
`_interceptorOk` 2679 · `_pollTimer` 2695 · `_enviandoRecuperacao` 2900 · `_tentandoNovamente` 2963
`RAMO_RESERVADOS` 3007 · `RAMO_CHAVES_PERIGOSAS` 3008 · `_prestadorEntrando` 3123 · `_consumindoConvite` 3165
`_pushTimers` 3222 · `APPEND_LISTS` 3224 · `MERGE_MAPS` 3232 · `IMMEDIATE_KEYS` 3234 · `_posicoesPorUid` 3303
`_nomesAmbiguosAvisados` 3307 · `_avisouPosicaoSemUid` 3498 · `_avisouSemPosicaoLocal` 3499
`_proximaTentativaLeitura` 3603 · `_filaSync` 4246 · `fbUnsubs` 4468 · `_avisouSessaoExpirada` 4664
`_fbLogs` 4690 · `tecnicos` 4905 · `AVATAR_IDS` 4918 · `avataresTecnicos` 4919 · `ICONS` 4933
`NAV_ITEMS` 4982 · `VRF_FASES` 4991 · `VRF_TOTAL_ETAPAS` 5003 · `vrfFasesConfig` 5013 · `vrfObras` 5034
`vrfObraAtualId` 5042 · `_mudouNaMigracaoTecVrfObras` 5081 · `vrfProgresso` 5121 · `vrfFotos` 5122
`vrfNotas` 5123 · `vrfRelatorios` 5124 · `vrfCheckins` 5125 · `localizacaoHistorico` 5131 · `tarefas` 5146
`liveTracks` 5148 · `vrfFotosMeta` 5150 · `vrfFloorTab` 5156 · `CHECKLIST_BASE` 5208 · `CHECKLIST_MANUT` 5220
`CHECKLIST_PREDIAL_BASE` 5230 · `CHECKLIST_PREDIAL_MANUT` 5242 · `RAMO_TEMPLATES` 5254
`checklistConfig` 5264 · `PRECO_TEMPLATES` 5311 · `precoConfig` 5338 · `moduloConfig` 5387 · `ETAPAS` 5423
`ETAPA_LBL` 5424 · `session` 5427 · `osList` 5428 · `clientes` 5429 · `manutencoes` 5430 · `settings` 5431
`financeiroNotas` 5432 · `currentView` 5433 · `currentFilter` 5434 · `currentDetailId` 5435
`mapaInstance` 5436 · `mapaMarkers` 5437 · `mapaTrails` 5438 · `_encerrandoPorRemocao` 5731
`_compartilhando` 5774 · `_avalNota` 5828 · `VIEW_META` 5884 · `navbarContexto` 5923 · `_TLD_GOOGLE` 6018
`_ultimoMapaId` 6074 · `_histLocAbertos` 6636 · `_vrfFotoTarget` 6936 · `_fotoEmProcessamento` 6969
`_travaFotoTimer` 6970 · `FOTO_MAX_BYTES` 6974 · `vrfMapaInstance` 7347 · `_vrfMissaoAndarIdx` 7534
`financeiroPeriodo` 8272 · `_reconciliandoEquipe` 8425 · `CONVITE_VALIDADE_MS` 8607 · `_timerFecharModal` 8945
`TOUR_VERSAO` 8971 · `TOUR_GESTOR` 8973 · `TOUR_TECNICO` 8987 · `TOUR_VIEWS_GESTOR` 9004
`TOUR_VIEWS_TECNICO` 9053 · `_tourPassos` 9065 · `_tourIndice` 9066 · `_tourResizeHandler` 9067
`_tourContextoAtual` 9071 · `mapaPainelAberto` 10225 · `mapaPainelColapsado` 10226 · `_avatarSvgCache` 10282
`gpsWatchId` 10498 · `LIVE_DURACAO_MS` 10499 · `LIVE_INTERVALO_MS` 10500 · `LIVE_DIST_MIN_M` 10501
`LIVE_MAX_PONTOS` 10502 · `_liveUltimoReg` 10503 · `_liveWakeLock` 10504 · `_liveGuardTimer` 10505
`GPS_CONSENT_VERSAO` 10509 · `execTarefaId` 10760 · `TF_LABEL` 10762 · `execOS` 11080 · `EXEC_ABERTA` 11087
`sigCtx` 11303 · `PUB_LIMITE_BYTES` 11466 · `PUB_VALIDADE_MS` 11469 · `MAX_TIMEOUT_MS` 11476
`_thumbCache` 11487 · `_pubUltimo` 11488 · `_pubTimer` 11835 · `_pubRota` 12028 · `_TINHA_CONTROLADOR` 12076
`RECARGA_ESPERA_MS` 12077 · `RECARGA_CARENCIA_MS` 12078 · `RECARGA_TETO` 12079 · `RECARGA_MARCA` 12080
`PROCURA_MINIMA_MS` 12081 · `BOTAO_ATUALIZAR_TETO_MS` 12082 · `MOTIVO_PUBLICO` 12086 · `_timerRecarga` 12087
`_timerBotaoAtualizar` 12088 · `_recargaManualPedida` 12089 · `_recargaPedida` 12090
`_ultimoMotivoAdiado` 12091 · `_timerFaixa` 12100 · `_ultimoMotivoFaixa` 12101 · `_ultimaProcura` 12102
`_versaoNovaDetectada` 12111

## Elementos com `id` (primeira ocorrência)

`splashScreen` 974 · `loginScreen` 976 · `loginBox` 979 · `loginTitle` 980 · `loginEmail` 983
`loginPass` 987 · `loginHint` 990 · `linkCriarContaTecnico` 993 · `recuperarBox` 1010 · `recInstrucao` 1013
`recFormulario` 1014 · `recEmail` 1015 · `btnRecuperar` 1016 · `recEnviado` 1021 · `recEmailEco` 1023
`cadastroBox` 1032 · `cadEmpresa` 1035 · `cadRamo` 1037 · `cadRamoOutroWrap` 1044 · `cadRamoOutro` 1044
`cadNome` 1045 · `cadEmail` 1046 · `cadSenha` 1047 · `prestadorBox` 1055 · `prestNome` 1059
`prestEmail` 1060 · `prestSenha` 1061 · `prestCodigo` 1062 · `semAcessoBox` 1067 · `conviteNome` 1071
`conviteCodigo` 1072 · `semAcessoUidWrap` 1078 · `semAcessoUid` 1078 · `pendenteBox` 1083 · `app` 1092
`backdrop` 1093 · `navbar` 1096 · `navbarBtns` 1103 · `fabNovo` 1111 · `floatMenuBackdrop` 1116
`floatMenuOptions` 1117 · `floatMenuBtn` 1118 · `sidebar` 1123 · `navico-splits` 1131 · `navLblSplit` 1131
`navico-vrf` 1134 · `navico-tarefas` 1137 · `navLblTarefas` 1137 · `navico-financeiro` 1140
`navico-config` 1145 · `userAvatar` 1157 · `userName` 1159 · `userRole` 1160 · `mainArea` 1169
`topTitle` 1174 · `topSub` 1175 · `topDate` 1179 · `syncBtn` 1180 · `viewToggle` 1183 · `tgDesktop` 1184
`tgMobile` 1185 · `syncAlerta` 1199 · `contentArea` 1201 · `toast` 1207 · `avisoVersao` 1221
`avisoVersaoIco` 1222 · `avisoVersaoMotivo` 1223 · `avisoVersaoBtn` 1224 · `lightbox` 1227
`lightboxImg` 1227 · `modalRoot` 1230 · `tourRoot` 1233 · `avalNotas` 5837 · `avalTexto` 5841
`osGridContainer` 6406 · `mapaBox` 6593 · `mapaPainelInfo` 6594 · `mapaCardEquipe` 6596
`mapaCardHistorico` 6600 · `vrfTabs` 6779 · `vrfPainel` 6782 · `vrfRespNome` 6786 · `vrfObs` 6787
`vrfCameraInput` 6791 · `vrfNotaTxt` 7084 · `vrfNovaObraNome` 7256 · `vrfNovaObraEndereco` 7257
`vrfMapaBox` 7356 · `vrfNome` 7491 · `vrfEndereco` 7492 · `vrfMeta` 7493 · `vrfAndaresList` 7495
`vrfMissaoTabs` 7545 · `vrfMissaoAndarAtual` 7546 · `vrfMissaoSteps` 7547 · `diagStatus` 7985
`diagTamanhos` 7988 · `diagAparelho` 7990 · `diagLogBody` 7992 · `moduloNome` 8091 · `moduloDesc` 8092
`novaCategoriaPreco` 8226 · `notaPrestador` 8346 · `notaValor` 8347 · `notaObs` 8349 · `finPeriodo` 8397
`finHierarquiaCard` 8409 · `tNome` 8513 · `tUid` 8517 · `modCardSplit` 8522 · `tSplit` 8523
`modCardVrf` 8528 · `tVrf` 8529 · `conviteCodigoInput` 8713 · `curOverlay` 8940 · `tourBackdrop` 9285
`tourSpot` 9286 · `tourCard` 9287 · `oCliente` 9376 · `clientesList` 9377 · `oEndereco` 9378 · `oTipo` 9380
`oTecnico` 9383 · `oData` 9386 · `oHora` 9387 · `oSplits` 9389 · `oObs` 9390 · `notaGestor` 9515
`osValor` 9521 · `osValorStatus` 9522 · `mCliente` 9583 · `mEndereco` 9585 · `mData` 9587 · `mTecnico` 9588
`mTipo` 9591 · `mRecorrencia` 9592 · `mObs` 9594 · `meData` 9683 · `meTipo` 9690 · `meRecorrencia` 9693
`meEndereco` 9698 · `meObs` 9699 · `cNome` 9826 · `cEndereco` 9827 · `cContato` 9828 · `gpsLabel` 10442
`tfNome` 10805 · `tfDesc` 10806 · `tfTec` 10807 · `tfMax` 10808 · `tfNotas` 10810 · `tarefaNota` 10902
`btnTarefaCheckin` 10913 · `tarefaCamInput` 10926 · `coordMapaBox` 11043 · `equipPanelArea` 11140
`checklistArea` 11147 · `sigCanvas` 11154 · `pendConcluir` 11158 · `btnConcluir` 11159 · `pubLinkInput` 11735
`pubZoom` 12020 · `pubZoomImg` 12020

## Classes CSS (onde são declaradas)

`.logo-img` 70 · `.splash-img` 73 · `.login-logo-wrap` 78 · `.login-logo-img` 79 · `.login-box` 81
`.login-field` 83 · `.btn-entrar` 89 · `.login-hint` 92 · `.sidebar` 101 · `.sidebar-header` 102
`.sidebar-logo-img` 103 · `.sidebar-nav` 105 · `.nav-section-label` 106 · `.nav-item` 107 · `.nav-ico` 111
`.nav-badge` 112 · `.sidebar-footer` 114 · `.sidebar-user` 115 · `.user-avatar` 116 · `.user-meta` 117
`.btn-sair` 120 · `.main` 128 · `.topbar` 130 · `.topbar-left` 131 · `.btn-hamburger` 132
`.topbar-title` 133 · `.topbar-sub` 134 · `.topbar-right` 135 · `.topbar-date` 136 · `.view-toggle` 138
`.content` 142 · `.view` 151 · `.page-head` 156 · `.page-title` 157 · `.page-desc` 158 · `.btn` 160
`.btn-primary` 161 · `.btn-gold` 163 · `.btn-ghost` 165 · `.btn-danger` 167 · `.btn-sm` 169
`.stats-grid` 173 · `.stat` 174 · `.stat-label` 180 · `.stat-num` 181 · `.two-col` 184 · `.card` 186
`.card-pad` 187 · `.card-head` 190 · `.filters` 194 · `.fbtn` 195 · `.os-grid` 199 · `.os-card` 200
`.os-card-top` 207 · `.os-client` 208 · `.os-addr` 209 · `.badge` 211 · `.b-pendente` 213 · `.b-andamento` 214
`.b-concluida` 215 · `.b-atrasada` 216 · `.b-revisao` 217 · `.os-meta` 219 · `.os-meta-i` 220 · `.etapas` 223
`.etapa` 224 · `.etapa-bar` 225 · `.etapa-lbl` 228 · `.empty` 232 · `.tech-row` 237 · `.tech-av` 239
`.tech-info` 240 · `.tech-nm` 241 · `.tech-st` 242 · `.hist-pessoa` 243 · `.hist-chev` 246
`.hist-eventos` 248 · `.hist-evento` 249 · `.tech-live` 250 · `.tech-off` 251 · `.fg` 254 · `.frow` 259
`.overlay` 262 · `.modal` 264 · `.modal-head` 266 · `.modal-body` 268 · `.modal-foot` 273 · `.toast` 276
`.lightbox` 283 · `.leaflet-container` 289 · `.vrf-placeholder` 292 · `.set-row` 298 · `.set-info` 300
`.switch` 302 · `.slider` 304 · `.ico` 310 · `.ico-sm` 311 · `.ico-lg` 312 · `.navbar` 315
`.navbar-logo` 316 · `.navbtn` 318 · `.navbtn-lbl` 323 · `.navbtn-badge` 324 · `.navbar-spacer` 325
`.navbtn-menu` 326 · `.float-menu-btn` 345 · `.float-menu-options` 351 · `.float-menu-opt` 353
`.fmo-lbl` 359 · `.float-menu-backdrop` 362 · `.fab` 365 · `.mod-grid` 410 · `.mod-card` 411 · `.chk-item` 424
`.chk-row` 426 · `.chk-cam` 427 · `.chk-arrow` 428 · `.chk-foto` 430 · `.bemvindo` 434 · `.bv-hero` 435
`.bv-title` 436 · `.bv-sub` 437 · `.bv-cards` 438 · `.bv-card` 439 · `.bv-card-ico` 441 · `.bv-card-name` 443
`.bv-card-desc` 444 · `.bv-card-go` 445 · `.bv-links` 448 · `.bv-link` 449 · `.vrf-dash-card` 453
`.vrf-dash-left` 455 · `.vrf-dash-tag` 456 · `.vrf-dash-nome` 458 · `.vrf-dash-meta` 459 · `.vrf-dash-pct` 460
`.vrf-dash-go` 461 · `.vrf-rel-resumo` 469 · `.vrf-rel-resumo-info` 471 · `.vrf-rel-resumo-go` 474
`.vrf-checkin-card` 478 · `.vrf-ci-ico` 480 · `.vrf-ci-info` 482 · `.vrf-checkin-item` 486
`.vrf-ci-badge` 488 · `.vrf-ci-item-info` 490 · `.vrf-missao-tabs` 495 · `.fbtn-badge` 498
`.vrf-missao-andar-atual` 499 · `.vrf-mis-grupo` 504 · `.vrf-mis-grupo-head` 505 · `.vrf-fotos-grid` 509
`.vrf-foto-card` 510 · `.vrf-foto-cap` 513 · `.vrf-foto-prest` 514 · `.vrf-foto-etapa` 516
`.vrf-foto-fase` 517 · `.vrf-foto-nota` 518 · `.vrf-andar-lista` 526 · `.vrf-andar-lista-card` 527
`.vrf-al-top` 529 · `.vrf-al-nome` 530 · `.vrf-al-pct` 531 · `.vrf-al-meta` 532 · `.vrf-al-abrir` 535
`.vrf-section-label` 539 · `.vrf-hero` 540 · `.vrf-hero-label` 542 · `.vrf-hero-pct` 543
`.vrf-hero-ring` 545 · `.vrf-hero-ring-in` 546 · `.vrf-hero-meta` 548 · `.vrf-floors` 551
`.vrf-floor-card` 552 · `.vrf-fc-head` 554 · `.vrf-fc-name` 555 · `.vrf-fc-pct` 556 · `.vrf-fc-meta` 557
`.vrf-bar` 561 · `.vrf-bar-fill` 562 · `.vrf-rel-item` 564 · `.vrf-rel-data` 566 · `.vrf-rel-info` 567
`.vrf-rel-pct` 569 · `.modal-wide` 572 · `.vrf-andar-prog` 573 · `.vrf-fase` 574 · `.vrf-fase-head` 575
`.vrf-fase-pct` 576 · `.vrf-fase-etapas` 577 · `.vrf-etapa` 578 · `.vrf-etapa-row` 580 · `.vrf-etapa-chk` 581
`.vrf-etapa-lbl` 583 · `.vrf-etapa-fotos` 584 · `.vrf-etapa-nota` 586 · `.vrf-etapa-gallery` 587
`.vrf-andar-row` 591 · `.vrf-andar-del` 593 · `.vrf-mfase` 597 · `.vrf-mfase-head` 598 · `.vrf-mstep` 599
`.vrf-mstep-chk` 602 · `.vrf-tec-bar` 606 · `.vrf-tec-bar-top` 607 · `.vrf-tec-pct` 608 · `.vrf-tabs` 610
`.vrf-tab` 612 · `.vrf-phase` 619 · `.vrf-ph` 620 · `.vrf-ph-num` 621 · `.vrf-ph-name` 622
`.vrf-ph-count` 623 · `.vrf-steps` 624 · `.vrf-step` 625 · `.vrf-step-box` 628 · `.vrf-step-ck` 629
`.vrf-step-body` 631 · `.vrf-step-txt` 632 · `.vrf-mdot` 633 · `.vrf-step-note` 634 · `.vrf-step-photos` 636
`.vrf-step-acts` 638 · `.vrf-act` 639 · `.vrf-act-badge` 642 · `.vrf-step-expand` 645 · `.vrf-step-prompt` 647
`.vrf-step-ebtns` 649 · `.vrf-ebtn` 650 · `.vrf-mis-card` 656 · `.vrf-mis-hdr` 657 · `.vrf-mis-title` 658
`.vrf-mis-badge` 660 · `.vrf-mis-desc` 661 · `.vrf-mis-stats` 662 · `.vrf-mis-steps` 663 · `.vrf-mis-step` 664
`.vrf-mis-chk` 666 · `.vrf-mis-txt` 668 · `.vrf-mis-fase` 669 · `.vrf-envio` 672 · `.btn-block` 673
`.statusbar-fill` 680 · `.backdrop` 681 · `.sync-btn` 701 · `.diag-status` 709 · `.diag-log` 710
`.diag-row` 711 · `.diag-dot` 713 · `.diag-hora` 719 · `.diag-msg` 720 · `.diag-empty` 721 · `.pend-box` 723
`.pend-titulo` 724 · `.pend-lista` 725 · `.pend-resto` 726 · `.diag-tam` 728 · `.diag-tam-nome` 730
`.diag-tam-kb` 731 · `.diag-barra` 732 · `.sync-alerta` 738 · `.sync-alerta-ico` 742 · `.sync-alerta-txt` 743
`.sync-alerta-acao` 744 · `.versao-nova` 770 · `.versao-nova-ico` 781 · `.versao-nova-txt` 782
`.versao-nova-motivo` 787 · `.versao-nova-btn` 792 · `.versao-nova-spin` 796 · `.tf-item` 830 · `.tf-top` 831
`.tf-nome` 832 · `.tf-status` 833 · `.tf-desc` 837 · `.tf-meta` 838 · `.tf-acts` 841 · `.tf-fotos-grid` 842
`.tf-foto` 843 · `.tf-foto-x` 845 · `.tf-checkin-hist` 846 · `.tf-checkin-dia` 847 · `.live-dot` 851
`.live-status` 852 · `.live-status-txt` 853 · `.live-hint` 856 · `.mk-live` 857 · `.avatar-marker` 862
`.avatar-marker-svg` 863 · `.avatar-marker-tag` 864 · `.avatar-andando` 867 · `.mapa-painel` 871
`.mapa-painel-head` 872 · `.mapa-painel-acoes` 873 · `.mapa-painel-btn` 874 · `.mapa-painel-body` 876
`.pub-link-box` 879 · `.foto-ausente` 887 · `.foto-mini` 888 · `.foto-mini-wrap` 889 · `.foto-mini-dica` 890
`.pub-token-fim` 892 · `.pub-top` 897 · `.pub-top-in` 898 · `.pub-marca` 899 · `.pub-marca-n` 900
`.pub-marca-s` 901 · `.pub-live` 902 · `.pub-wrap` 904 · `.pub-load` 905 · `.pub-erro` 906 · `.pub-card` 909
`.pub-sub` 911 · `.pub-pill` 912 · `.pub-info` 915 · `.pub-prog-l` 916 · `.pub-prog-bar` 918 · `.pub-fase` 920
`.pub-fase-h` 921 · `.pub-fase-bar` 924 · `.pub-et` 926 · `.pub-et-top` 929 · `.pub-et-mk` 930
`.pub-et-lbl` 933 · `.pub-et-nota` 934 · `.pub-et-img` 935 · `.pub-et-mais` 936 · `.pub-nota-corte` 937
`.pub-foot` 938 · `.pub-zoom` 939 · `.tour-backdrop` 944 · `.tour-spot` 945 · `.tour-card` 946
`.tour-dots` 949 · `.tour-dot` 950 · `.tour-foot` 952 · `.tour-foot-right` 953 · `.tour-skip` 954
`.tour-back` 956 · `.tour-next` 958 · `.btn-tour` 960
