<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **10.717 linhas** e **656 KB** — ler o arquivo inteiro custa ~192 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

**Como usar:** ache o nome aqui, pegue a linha, e abra só o trecho (`sed -n '1200,1260p' index.html`). Nunca leia o arquivo inteiro para localizar algo.

**O que este mapa NÃO faz:** ele não diz o que o código faz. Decidir pelo mapa sem abrir a função é pior que deduzir a partir do código — é deduzir sem nem ter lido.

| | |
|---|---|
| Funções | 576 |
| Estado de topo (`const`/`let`) | 178 |
| Elementos com `id` | 164 |
| Classes CSS | 346 |
| Seções do arquivo | 31 |

## Seções, na ordem do arquivo

`LOGIN / SPLASH` 59 · `SPLASH DE ENTRADA + LOGO OFICIAL` 61 · `APP SHELL` 88 · `COMPONENTES` 144
`ÍCONES SVG (Feather-style, contorno)` 303 · `BARRA DE NAVEGAÇÃO — DESKTOP (rail vertical à esquerda)` 308
`DESKTOP LIMPO: esconde a rail lateral, sidebar única` 328 · `BARRA DE NAVEGAÇÃO — MOBILE (inferior fixa)` 361
`MODO MOBILE FORÇADO (toggle no desktop)` 384 · `BOAS-VINDAS + DASHBOARD CENTRAL` 426
`VRF — painel do gestor` 531 · `VRF — checklist do prestador` 598
`TUTORIAL GUIADO (coach-marks/spotlight) — Story 17` 893 · `MAPPO — Sincronização em nuvem (Firebase)` 1160
`VRF — estrutura de dados de obra` 4098
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 4557 · `RENDER DE VIEWS` 5093
`DASHBOARD` 5178 · `ORDENS` 5314 · `CLIENTES` 5369 · `MANUTENÇÕES` 5440 · `MAPA` 5471 · `SPLITS` 5589
`VRF (placeholder pra integração)` 5613 · `CONFIG` 6832 · `GESTÃO DE TÉCNICOS (Configurações)` 7265
`MODAIS` 7680 · `MAPA (Leaflet)` 8682 · `APP DO TÉCNICO (dentro do mesmo arquivo)` 8860
`TAREFAS ADICIONAIS (personalizadas)` 9178 · `NOTIFICAÇÕES DE MANUTENÇÃO` 9795

## Funções, agrupadas pela seção onde vivem

**MAPPO — Sincronização em nuvem (Firebase)**

`ramoTemVRF` 1178 · `_idbAbrir` 1204 · `_idbTx` 1219 · `idbGravarFoto` 1232 · `idbLerFoto` 1235
`idbApagarFoto` 1238 · `idbTodasAsChaves` 1241 · `espacoDoAparelho` 1245 · `_ehReferenciaDeFoto` 1262
`_cachePor` 1271 · `_opsEmVooTotal` 1279 · `_opEmVooNome` 1280 · `_abrirOp` 1281 · `_fecharOp` 1282
`_emVoo` 1287 · `guardarFotoNoAparelho` 1303 · `fotoBytes` 1314 · `imgFoto` 1338 · `_pintarUma` 1346
`pintarFotos` 1377 · `ligarPintorDeFotos` 1382 · `_bytesDe` 1401 · `_nomeAmigavel` 1429 · `_nomeDoAndar` 1434
`_semNuvem` 1445 · `_vigiarConexao` 1453 · `_atualizarAlertaSync` 1459 · `_docDoAndar` 1523
`_ehDocDeFotos` 1524 · `_fotoOSDoc` 1528 · `_camposFotoOS` 1533 · `_separarFotosOS` 1545
`_resolverFotosOS` 1568 · `_valorFotoDe` 1607 · `_preservarFotosNoMerge` 1618 · `_reancorarConversoesOS` 1648
`migrarFotosParaOArmazem` 1667 · `migrarFotosObraETarefaParaOArmazem` 1706 · `_fotosJaEnviadas` 1754
`_esquecerEnvio` 1758 · `_marcarFotoEnviada` 1767 · `_idFotoPorConteudo` 1780 · `_idFotoObra` 1789
`_ehDocFotoObra` 1790 · `_ehFotoDeVerdade` 1793 · `_separarFotosAndar` 1795 · `_resolverFotosAndar` 1814
`_apagarAndarNaNuvem` 1866 · `_migracaoFotosPendente` 1891 · `_marcarMigracaoFotos` 1894
`_idFotoTarefa` 1901 · `_ehDocFotoTarefa` 1902 · `_chaveFotoTarefa` 1906 · `_readicionarFotoTarefa` 1912
`_separarFotosTarefa` 1928 · `_resolverFotosTarefa` 1950 · `_preservarFotosTarefaNoMerge` 1997
`_mesclarAndar` 2043 · `_saveTouch` 2067 · `_pendDe` 2076 · `_temPend` 2077 · `_arr` 2079 · `_obj` 2080
`_porId` 2081 · `_setLocalQuiet` 2084 · `_anotarPendentes` 2100 · `_detectarMudancasNaoVistas` 2130
`_marcarAlteracaoLocal` 2141 · `_ehErroDeCota` 2151 · `_fecharAvisoMemoria` 2161 · `_avisarMemoriaCheia` 2162
`_testInterceptor` 2222 · `_startPolling` 2237 · `fbInit` 2257 · `_resolverWorkspace` 2295
`_cacheWorkspace` 2331 · `_lerCacheWorkspace` 2334 · `_aplicarSessaoResolvida` 2339 · `_mostrarBoxLogin` 2370
`mostrarLogin` 2375 · `mostrarCadastroEmpresa` 2376 · `mostrarPrestadorBox` 2377
`mostrarRecuperarSenha` 2379 · `enviarRecuperacaoSenha` 2396 · `_mostrarSemAcesso` 2435
`_mostrarUidManual` 2444 · `_mostrarPendente` 2448 · `_tentarNovamenteAcesso` 2455 · `_sairSemAcesso` 2464
`_slugify` 2469 · `_gerarSufixoWs` 2474 · `_ramoCustomInvalido` 2485 · `_mensagemErroAuth` 2495
`cadastrarEmpresa` 2505 · `prestadorEntrar` 2572 · `_consumirConviteTecnico` 2611 · `fbPush` 2670
`_gravarMesclado` 2679 · `_nomeDoUid` 2705 · `_guardarPosicaoDeUid` 2726 · `_semVazios` 2732
`_meuCorpoPosicao` 2739 · `_supremaciaPorUid` 2751 · `_remontarPosicoes` 2767
`_agendarEnvioDaMinhaPosicao` 2799 · `_aplicarPosicaoDeUid` 2814 · `_limparEstadoDePosicao` 2826
`_registrarFalhaPosicao` 2839 · `_pushMinhaPosicao` 2861 · `_pullPosicoes` 2924
`_retentarLeituraPosicoes` 2943 · `_pushFotosPorAndar` 2951 · `_confirmarEnvioAndar` 3051
`_pushOSSemFotos` 3064 · `_pushTarefasSemFotos` 3131 · `_doPush` 3210 · `_doPushAgora` 3214 · `_idAppend` 3282
`_mergeLista` 3285 · `_mergeItens` 3297 · `_mergeLeafs` 3320 · `_confirmarEnvio` 3337 · `_mergeMapa` 3368
`_reancorarExecOS` 3382 · `_execucaoAberta` 3390 · `_aplicarNaMemoria` 3393 · `_ehChaveDeSync` 3423
`_aplicarShardFotos` 3428 · `_aplicarLegadoFotos` 3455 · `_limparPubVazados` 3479 · `_naFilaSync` 3493
`_aplicarOSComFotos` 3502 · `_aplicarListaOS` 3511 · `_aplicarTarefasComFotos` 3531 · `fbApply` 3553
`fbOnRemoteChange` 3631 · `fbStartListeners` 3681 · `_vigiarMembership` 3728 · `_remoteMs` 3743
`fbStopListeners` 3749 · `fbPullAll` 3752 · `fbSeedFromLocal` 3769 · `initSync` 3797 · `_semAutenticacao` 3812
`_voltarAoLogin` 3844 · `fbBoot` 3854 · `fbLog` 3864 · `renderDiagTamanhos` 3872 · `renderDiagAparelho` 3928
`renderDebugLogs` 3967 · `syncManual` 3980 · `saveTecnicos` 4032 · `nomesTecnicos` 4033 · `getTecnico` 4034
`avatarDoTecnico` 4039 · `setMeuAvatar` 4040 · `svgIco` 4087

**VRF — estrutura de dados de obra**

`saveVrfFasesConfig` 4115 · `_garantirVrfFasesConfig` 4116 · `vrfFasesAtuais` 4120
`vrfTotalEtapasAtuais` 4122 · `vrfObraAtual` 4134 · `vrfResolverObraAtual` 4136 · `_vrfPertenceObra` 4148
`_vrfPertenceObraAtual` 4149 · `_novoIdAndar` 4151 · `_novoIdObra` 4152 · `vrfObrasDoTecnico` 4164
`vrfObrasPermitidas` 4169 · `vrfTemAtividadeObras` 4174 · `vrfProgGeralObras` 4177
`_vrfResumoDashObras` 4182 · `registrarHistoricoLocalizacao` 4198 · `_chaveCheckin` 4213
`_guardarMeuLocalDeCheckin` 4214 · `_ehObjeto` 4225 · `_podarCheckins` 4227 · `_mergePosicaoDoc` 4233
`_localDoEvento` 4242 · `saveTarefas` 4252 · `saveLive` 4254 · `saveVrfFotosMeta` 4256
`vrfFotoPrestador` 4257 · `vrfMissaoAndar` 4273 · `vrfMissaoTotal` 4274 · `vrfMissaoInclui` 4275
`saveVrfObra` 4277 · `saveVrfProgresso` 4278 · `saveVrfFotos` 4279 · `saveVrfNotas` 4280 · `vrfProgAndar` 4283
`vrfProgObra` 4290 · `vrfProgGeral` 4296 · `vrfProgFase` 4297 · `vrfCorProg` 4303 · `saveChecklistConfig` 4355
`_fallbackChecklistRamo` 4358 · `ehManutencao` 4364 · `checklistDoTipo` 4365 · `corrigirChecklistSeVazio` 4372
`savePrecoConfig` 4406 · `_fallbackPrecoRamo` 4409 · `_garantirPrecoConfig` 4414 · `_precoCfgExibicao` 4418
`_normTipo` 4421 · `valorDoTipo` 4423 · `_moduloDefaultParaRamo` 4430 · `saveModuloConfig` 4435
`_fallbackModuloRamo` 4437 · `_garantirModuloConfig` 4441 · `moduloSplitAtual` 4445
`_aplicarModuloVocabulario` 4449 · `saveOS` 4479 · `saveClientes` 4480 · `saveManut` 4481
`saveSettings` 4482 · `saveSession` 4483 · `saveFinanceiroNotas` 4484 · `fazerLogin` 4487 · `entrarApp` 4502

**HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento**

`renderTecnicoHome` 4558 · `injetarIcones` 4653 · `getNavItems` 4665 · `montarNavbar` 4703
`montarFloatMenu` 4718 · `floatMenuNav` 4729 · `toggleFloatMenu` 4735 · `_encerrarPorAcessoRemovido` 4748
`logout` 4768 · `compartilharApp` 4786 · `abrirAvaliarApp` 4831 · `_renderAvalNotas` 4851
`_setAvalNota` 4856 · `enviarFeedbackApp` 4861 · `nav` 4905 · `ajustarNavbarContexto` 4928
`openSidebar` 4937 · `closeSidebar` 4938 · `setView` 4941 · `toast` 4954 · `fmtDate` 4964 · `fmtMoeda` 4965
`_parseMoeda` 4967 · `escapeHtml` 4988 · `escJsAttr` 4992 · `_ehHostDeMapa` 4996 · `_podarFimDaUrl` 5008
`urlDeMapaNoTexto` 5020 · `abrirMapaDaOS` 5036 · `_btnMapaOS` 5056 · `hoje` 5060 · `openLightbox` 5062
`toggleChkFoto` 5074 · `closeLightbox` 5080 · `updateDate` 5081 · `statusReal` 5082 · `etapaAtual` 5083

**RENDER DE VIEWS**

`aplicarMenuTecnico` 5095 · `_renderViewConteudo` 5106 · `renderView` 5159 · `atualizarBadges` 5164

**DASHBOARD**

`vrfTemAtividade` 5180 · `_vrfResumoDash` 5184 · `renderBemVindoGestor` 5187 · `cardVRFdash` 5217
`renderDashboard` 5236 · `renderEquipeMini` 5289 · `renderManutMini` 5301

**ORDENS**

`renderOrdens` 5315 · `setFilter` 5327 · `renderOSGrid` 5329 · `osCardHTML` 5342

**CLIENTES**

`renderClientes` 5370

**MANUTENÇÕES**

`renderManutencoes` 5441 · `manutCardHTML` 5453

**MAPA**

`renderMapa` 5472 · `renderHistoricoLocalizacao` 5504 · `_histLocToggle` 5536 · `_localValido` 5539
`_accValida` 5542 · `verCheckinNoMapa` 5545 · `_mostrarCheckinNoMapa` 5556 · `voltarMapaAoVivo` 5583

**SPLITS**

`renderSplits` 5590

**VRF (placeholder pra integração)**

`renderVRF` 5614 · `vrfCheckinHoje` 5621 · `vrfCardCheckin` 5625 · `vrfFazerCheckin` 5645
`vrfSalvarCheckin` 5663 · `renderVRFtecnico` 5680 · `vrfMissaoProgresso` 5740 · `vrfSetTab` 5749
`vrfRenderMissaoPainel` 5758 · `vrfRenderAndarPainel` 5803 · `vrfToggleTec` 5856 · `vrfAtualizarTabs` 5868
`vrfAbrirCamera` 5882 · `_assinaturaComprimida` 5889 · `vrfComprimirImagem` 5913 · `vrfSetupCamera` 5961
`vrfAbrirNota` 5996 · `vrfSalvarNota` 6008 · `vrfVerFoto` 6019 · `vrfExcluirFoto` 6032
`vrfRelatoriosAtivos` 6042 · `vrfRemoverRelatorio` 6043 · `vrfEnviarRelatorio` 6058 · `renderVRFgestor` 6069
`renderVRFobras` 6149 · `renderVRFsemAcesso` 6175 · `vrfNovaObraModal` 6179 · `vrfCriarObra` 6191
`vrfSelecionarObra` 6212 · `renderVRFandares` 6222 · `renderVRFrelatorios` 6256 · `renderVRFmapa` 6274
`initVRFmapa` 6296 · `vrfCentralizarMapa` 6324 · `renderVRFfotos` 6329 · `vrfVerFotoDetalhe` 6366
`vrfMissaoResumo` 6388 · `vrfConfigObra` 6407 · `vrfAddAndar` 6429 · `vrfRemoverAndar` 6433
`vrfRenomearAndar` 6445 · `vrfSalvarObra` 6446 · `vrfConfigMissao` 6459 · `vrfMissaoTab` 6479
`vrfRenderMissaoSteps` 6484 · `vrfToggleMissao` 6503 · `vrfSalvarMissao` 6517 · `vrfAbrirAndar` 6524
`vrfToggleEtapa` 6569 · `carregarJsPDF` 6580 · `exportarPDFos` 6592 · `gerarPDFos` 6602
`vrfExportarPDF` 6712 · `gerarPDFandar` 6724

**CONFIG**

`renderConfig` 6833 · `toggleSet` 6913 · `setField` 6914 · `_templateRamoFallback` 6918
`_garantirChecklistConfig` 6923 · `_checklistCfgExibicao` 6927 · `renderChecklistConfig` 6930
`editarItemChecklist` 6949 · `removerItemChecklist` 6960 · `adicionarItemChecklist` 6969
`renderModuloConfig` 6983 · `salvarModuloConfig` 6991 · `renderVrfFasesConfig` 7006 · `editarEtapaVrf` 7028
`removerEtapaVrf` 7042 · `adicionarEtapaVrf` 7064 · `renderPrecoConfig` 7080 · `editarPrecoCategoria` 7097
`removerPrecoCategoria` 7107 · `adicionarPrecoCategoria` 7114 · `setFinanceiroPeriodo` 7129
`_dentroDoPeriodo` 7130 · `_rotuloPeriodo` 7141 · `financeiroResumo` 7145 · `renderFinanceiroHierarquia` 7162
`renderFinanceiroNotas` 7193 · `removerNotaFinanceira` 7209 · `adicionarNotaFinanceira` 7220
`renderFinanceiro` 7239

**GESTÃO DE TÉCNICOS (Configurações)**

`_reconciliarEquipe` 7268 · `renderEquipeConfig` 7304 · `openModalTecnico` 7337
`_vincularAcessoTecnico` 7390 · `_gerarCodigoConvite` 7407 · `_conviteExpirado` 7419
`gerarConviteTecnico` 7423 · `revogarConviteTecnico` 7454 · `_revogarConviteSeExistir` 7471
`_mostrarModalConvite` 7487 · `_copiarConviteCodigo` 7509 · `_atualizarNomeMembro` 7525
`_renomearTecnicoEmDados` 7533 · `salvarTecnico` 7549 · `removerTecnico` 7603 · `toggleModuloTec` 7639
`toggleObraTec` 7659 · `emptyState` 7676 · `diasAte` 7677 · `getTecnicoLoc` 7678

**MODAIS**

`showModal` 7681 · `closeModal` 7684 · `_temTourVisto` 7787 · `_gravarTourVisto` 7796
`_temTourViewVisto` 7804 · `_gravarTourViewVisto` 7810 · `_tourAlvoCandidatos` 7820 · `_tourElExiste` 7824
`_tourAdiarReposicaoAposAbrirSidebar` 7836 · `_tourAdiarReposicaoAposAbrirFloatMenu` 7850
`_tourElVisivel` 7864 · `_tourExisteProximoVisivel` 7892 · `_tourExisteAnteriorVisivel` 7896
`_tourIniciar` 7901 · `_tourIniciarView` 7910 · `_tourEntrarView` 7919 · `_tourAvancar` 7932
`_tourMostrarPasso` 7941 · `_tourReposicionar` 7974 · `_tourFechar` 8000 · `openModalOS` 8020 · `criarOS` 8046
`_selectTecnicoReatribuir` 8079 · `reatribuirOS` 8092 · `openDetalhe` 8103 · `salvarNota` 8184
`salvarValorOS` 8186 · `excluirOS` 8196 · `revisarOS` 8197 · `openModalManut` 8200 · `criarManut` 8225
`salvarManutEdicao` 8246 · `_reofereceAgenda` 8273 · `openModalManutEdit` 8292 · `excluirManut` 8329
`concluirManut` 8330 · `criarOSdeManut` 8341 · `agendarProximaManut` 8346 · `_clienteUniao` 8349
`_normNome` 8360 · `_clienteNomeEmUso` 8364 · `_clienteGrafias` 8376 · `_clienteNomeEmUsoAoCriar` 8386
`openModalCliente` 8397 · `_clienteContagem` 8414 · `_confirmarFusaoCliente` 8419 · `_avisarFalhaCliente` 8432
`_aplicarCliente` 8443 · `criarCliente` 8515 · `_clienteFixado` 8554 · `menuCliente` 8558
`selecionarVariosClientes` 8585 · `excluirCliente` 8589 · `fixarCliente` 8617 · `openHistoricoCliente` 8647
`abrirGoogleAgenda` 8670

**MAPA (Leaflet)**

`_painelMapaConteudoHtml` 8688 · `_renderPainelMapa` 8711 · `abrirPainelMapa` 8728 · `fecharPainelMapa` 8734
`toggleColapsoPainelMapa` 8735 · `_carregarAvatarSvg` 8739 · `_avatarMarkerHtml` 8752 · `initMapa` 8762
`atualizarMarcadores` 8774 · `loadLeaflet` 8843

**APP DO TÉCNICO (dentro do mesmo arquivo)**

`renderTecnicoApp` 8861 · `meuAvatarBtnLabel` 8886 · `abrirEscolhaAvatar` 8889 · `escolherMeuAvatar` 8906
`secTec` 8913 · `afterTecnicoRender` 8926 · `_temConsentimentoGPS` 8941 · `_gravarConsentimentoGPS` 8950
`_distM` 8958 · `ultimoCheckinHojeTs` 8966 · `meuLive` 8984 · `liveAtivo` 8985 · `liveRestanteMs` 8986
`fmtDuracaoMs` 8987 · `toggleGPS` 8993 · `toggleLive` 8994 · `_mostrarConsentimentoGPS` 9001
`_confirmarConsentimentoGPS` 9014 · `iniciarLive` 9021 · `pararLive` 9056 · `_ligarWatchLive` 9068
`liveRegistrarPonto` 9077 · `_pedirWakeLock` 9100 · `_soltarWakeLock` 9108 · `_ligarGuardaLive` 9114
`retomarLiveSePreciso` 9125 · `salvarPosicao` 9138 · `msgErroGPS` 9145 · `updateGPSLabel` 9153
`liveBlocoHTML` 9161

**TAREFAS ADICIONAIS (personalizadas)**

`getExecTarefa` 9180 · `renderTarefas` 9183 · `renderTarefasGestor` 9188 · `openModalTarefa` 9218
`salvarTarefa` 9237 · `excluirTarefa` 9254 · `verTarefaDetalhe` 9261 · `renderTarefasTecnico` 9284
`abrirTarefa` 9310 · `voltarTarefa` 9311 · `rerenderTarefaExec` 9312 · `renderExecTarefa` 9314
`setupTarefaCam` 9356 · `tarefaRemoverFoto` 9390 · `tarefaSalvarNota` 9399 · `tarefaCheckin` 9407
`tarefaFinalizarCheckin` 9429 · `abrirMapaCoord` 9448 · `tarefaCheckinHoje` 9471 · `concluirTarefa` 9476
`_lembrarExecucao` 9492 · `_esquecerExecucao` 9496 · `_retomarExecucaoSePreciso` 9500 · `abrirExecucao` 9512
`renderExecucao` 9522 · `switchEquipTab` 9573 · `updEquip` 9594 · `onEquipFoto` 9595
`renderChecklistExec` 9617 · `toggleCheck` 9645 · `onCheckFoto` 9654 · `execCheckin` 9669
`finalizarCheckin` 9690 · `initSigCanvas` 9700 · `limparSig` 9712 · `_pendenciasParaConcluir` 9715
`verificarConcluir` 9739 · `execConcluir` 9754 · `saveExecOS` 9772 · `voltarExec` 9773
`renderManutTecnico` 9776

**NOTIFICAÇÕES DE MANUTENÇÃO**

`startNotifChecker` 9796 · `checkManutencoes` 9821 · `notificarNavegador` 9839 · `enviarEmailManut` 9846
`enviarSMSManut` 9847 · `agendarLonge` 9855 · `cancelarLonge` 9864 · `_pubToken` 9868 · `pubURL` 9875
`_thumbKey` 9876 · `_thumb` 9880 · `pubPayloadOS` 9904 · `pubPayloadObra` 9934 · `publicarAcompanhamento` 9983
`_precisaNovoToken` 10000 · `gerarLinkOS` 10006 · `conferirLinkNoServidor` 10019 · `gerarLinkObra` 10033
`abrirModalLink` 10043 · `revogarLink` 10099 · `emitirEnderecoNovo` 10119 · `marcarLinkEnviado` 10141
`copiarLinkPub` 10150 · `agendarRepublicacao` 10168 · `republicarAtivos` 10173 · `_pubRotaToken` 10188
`_mostrarLinkAntigo` 10196 · `iniciarModoPublico` 10210 · `_pubOuvirToken` 10227 · `renderPublicoErro` 10263
`_pubStatusLbl` 10267 · `renderPublico` 10270 · `pubZoom` 10330 · `_lerMarcaRecarga` 10381
`_marcarRecarga` 10393 · `_campoComTextoNaoSalvo` 10403 · `_porQueNaoRecarregarAgora` 10416
`_recarregarQuandoSeguro` 10438 · `_motivoParaPessoa` 10476 · `_pedidoDaFaixa` 10491 · `_logFaixa` 10496
`_recarregarPorFaltaDeNuvem` 10503 · `_tentarDeNovoPelaFaixa` 10526 · `_acenderFaixaVersao` 10550
`_desenharIconeVersao` 10564 · `_medirAvisoVersao` 10573 · `_mostrarMotivoVersao` 10590
`_devolverBotaoAtualizar` 10599 · `_esperarResolve` 10609 · `_apressarAtualizacao` 10618
`_avisarVersaoNova` 10650 · `_avisarVersaoVelhaPorErro` 10659

## Estado de topo de arquivo

`firebaseConfig` 1161 · `fbApp` 1171 · `WORKSPACE` 1172 · `WORKSPACE_RAMO` 1173 · `WORKSPACE_NOME` 1174
`_signupInProgress` 1175 · `SYNC_KEYS` 1181 · `POSICAO_KEYS` 1191 · `KEYS_VIGIADAS` 1192 · `_quietWrite` 1195
`_bootDone` 1196 · `_lastPushKey` 1197 · `_snapshot` 1198 · `IDB_NOME` 1202 · `_idbConn` 1203
`FOTO_CACHE_MAX` 1269 · `_fotoCache` 1270 · `_opsEmVoo` 1278 · `_pintorLigado` 1345 · `DOC_LIMITE_BYTES` 1399
`DOC_ALERTA_BYTES` 1400 · `_falhasEnvio` 1405 · `_falhasLeitura` 1407 · `_chavesQuaseCheias` 1408
`_versaoNovaDisponivel` 1410 · `NOMES_DOC` 1413 · `_rondaNuvem` 1452 · `ITEM_LISTS` 1515 · `LEAF_MAPS` 1517
`CHAVE_FOTOS` 1520 · `FOTOS_PREFIXO` 1522 · `FOTO_OS_PREFIXO` 1527 · `MIGR_IDB_CHAVE` 1646
`MIGR_IDB_OT_CHAVE` 1705 · `FOTO_OBRA_PREFIXO` 1778 · `MIGR_FOTOS_CHAVE` 1890 · `FOTO_TAREFA_PREFIXO` 1900
`SEP` 2058 · `_pend` 2061 · `_localTouch` 2062 · `PUB_KEYS` 2148 · `_avisoMemoriaAberto` 2160
`_interceptorOk` 2221 · `_pollTimer` 2236 · `_enviandoRecuperacao` 2395 · `_tentandoNovamente` 2454
`RAMO_RESERVADOS` 2483 · `RAMO_CHAVES_PERIGOSAS` 2484 · `_prestadorEntrando` 2571 · `_consumindoConvite` 2609
`_pushTimers` 2662 · `APPEND_LISTS` 2664 · `MERGE_MAPS` 2666 · `IMMEDIATE_KEYS` 2668 · `_posicoesPorUid` 2701
`_nomesAmbiguosAvisados` 2704 · `_avisouPosicaoSemUid` 2857 · `_avisouSemPosicaoLocal` 2858
`_proximaTentativaLeitura` 2942 · `_filaSync` 3492 · `fbUnsubs` 3680 · `_avisouSessaoExpirada` 3841
`_fbLogs` 3863 · `tecnicos` 4031 · `AVATAR_IDS` 4037 · `avataresTecnicos` 4038 · `ICONS` 4048
`NAV_ITEMS` 4090 · `VRF_FASES` 4099 · `VRF_TOTAL_ETAPAS` 4111 · `vrfFasesConfig` 4114 · `vrfObras` 4125
`vrfObraAtualId` 4133 · `_mudouNaMigracaoTecVrfObras` 4154 · `vrfProgresso` 4190 · `vrfFotos` 4191
`vrfNotas` 4192 · `vrfRelatorios` 4193 · `vrfCheckins` 4194 · `localizacaoHistorico` 4197
`CHECKINS_MAX` 4224 · `tarefas` 4251 · `liveTracks` 4253 · `vrfFotosMeta` 4255 · `vrfFloorTab` 4261
`CHECKLIST_BASE` 4306 · `CHECKLIST_MANUT` 4318 · `CHECKLIST_PREDIAL_BASE` 4328
`CHECKLIST_PREDIAL_MANUT` 4338 · `RAMO_TEMPLATES` 4348 · `checklistConfig` 4354 · `PRECO_TEMPLATES` 4384
`precoConfig` 4405 · `moduloConfig` 4434 · `ETAPAS` 4461 · `ETAPA_LBL` 4462 · `session` 4465 · `osList` 4466
`clientes` 4467 · `manutencoes` 4468 · `settings` 4469 · `financeiroNotas` 4470 · `currentView` 4471
`currentFilter` 4472 · `currentDetailId` 4473 · `mapaInstance` 4474 · `mapaMarkers` 4475 · `mapaTrails` 4476
`_encerrandoPorRemocao` 4747 · `_compartilhando` 4785 · `_avalNota` 4830 · `VIEW_META` 4886
`navbarContexto` 4927 · `_TLD_GOOGLE` 4995 · `_ultimoMapaId` 5035 · `_histLocAbertos` 5535
`_checkinNoMapa` 5543 · `_checkinCamadas` 5544 · `_vrfFotoTarget` 5881 · `_fotoEmProcessamento` 5908
`_travaFotoTimer` 5909 · `FOTO_MAX_BYTES` 5911 · `vrfMapaInstance` 6273 · `_vrfMissaoAndarIdx` 6458
`financeiroPeriodo` 7128 · `_reconciliandoEquipe` 7267 · `CONVITE_VALIDADE_MS` 7418 · `_timerFecharModal` 7683
`TOUR_VERSAO` 7697 · `TOUR_GESTOR` 7699 · `TOUR_TECNICO` 7713 · `TOUR_VIEWS_GESTOR` 7722
`TOUR_VIEWS_TECNICO` 7768 · `_tourPassos` 7780 · `_tourIndice` 7781 · `_tourResizeHandler` 7782
`_tourContextoAtual` 7784 · `mapaPainelAberto` 8685 · `mapaPainelColapsado` 8686 · `_avatarSvgCache` 8738
`gpsWatchId` 8930 · `LIVE_DURACAO_MS` 8931 · `LIVE_INTERVALO_MS` 8932 · `LIVE_DIST_MIN_M` 8933
`LIVE_MAX_PONTOS` 8934 · `_liveUltimoReg` 8935 · `_liveWakeLock` 8936 · `_liveGuardTimer` 8937
`GPS_CONSENT_VERSAO` 8940 · `execTarefaId` 9179 · `TF_LABEL` 9181 · `execOS` 9489 · `EXEC_ABERTA` 9491
`sigCtx` 9699 · `PUB_LIMITE_BYTES` 9850 · `PUB_VALIDADE_MS` 9852 · `MAX_TIMEOUT_MS` 9854 · `_thumbCache` 9865
`_pubUltimo` 9866 · `_pubTimer` 10167 · `_pubRota` 10336 · `_TINHA_CONTROLADOR` 10359
`RECARGA_ESPERA_MS` 10360 · `RECARGA_CARENCIA_MS` 10361 · `RECARGA_TETO` 10362 · `RECARGA_MARCA` 10363
`PROCURA_MINIMA_MS` 10364 · `BOTAO_ATUALIZAR_TETO_MS` 10365 · `MOTIVO_PUBLICO` 10367 · `_timerRecarga` 10368
`_timerBotaoAtualizar` 10369 · `_recargaManualPedida` 10370 · `_recargaPedida` 10371
`_ultimoMotivoAdiado` 10372 · `_timerFaixa` 10374 · `_ultimoMotivoFaixa` 10375 · `_ultimaProcura` 10376
`_versaoNovaDetectada` 10378

## Elementos com `id` (primeira ocorrência)

`splashScreen` 922 · `loginScreen` 924 · `loginBox` 927 · `loginTitle` 928 · `loginEmail` 931
`loginPass` 935 · `loginHint` 938 · `linkCriarContaTecnico` 941 · `recuperarBox` 953 · `recInstrucao` 956
`recFormulario` 957 · `recEmail` 958 · `btnRecuperar` 959 · `recEnviado` 963 · `recEmailEco` 965
`cadastroBox` 974 · `cadEmpresa` 977 · `cadRamo` 979 · `cadRamoOutroWrap` 986 · `cadRamoOutro` 986
`cadNome` 987 · `cadEmail` 988 · `cadSenha` 989 · `prestadorBox` 995 · `prestNome` 999 · `prestEmail` 1000
`prestSenha` 1001 · `prestCodigo` 1002 · `semAcessoBox` 1007 · `conviteNome` 1011 · `conviteCodigo` 1012
`semAcessoUidWrap` 1018 · `semAcessoUid` 1018 · `pendenteBox` 1023 · `app` 1032 · `backdrop` 1033
`navbar` 1036 · `navbarBtns` 1043 · `fabNovo` 1051 · `floatMenuBackdrop` 1056 · `floatMenuOptions` 1057
`floatMenuBtn` 1058 · `sidebar` 1063 · `navico-splits` 1071 · `navLblSplit` 1071 · `navico-vrf` 1074
`navico-tarefas` 1077 · `navLblTarefas` 1077 · `navico-financeiro` 1080 · `navico-config` 1085
`userAvatar` 1097 · `userName` 1099 · `userRole` 1100 · `mainArea` 1109 · `topTitle` 1114 · `topSub` 1115
`topDate` 1119 · `syncBtn` 1120 · `viewToggle` 1123 · `tgDesktop` 1124 · `tgMobile` 1125 · `syncAlerta` 1134
`contentArea` 1136 · `toast` 1142 · `avisoVersao` 1145 · `avisoVersaoIco` 1146 · `avisoVersaoMotivo` 1147
`avisoVersaoBtn` 1148 · `lightbox` 1151 · `lightboxImg` 1151 · `modalRoot` 1154 · `tourRoot` 1157
`avalNotas` 4839 · `avalTexto` 4843 · `osGridContainer` 5324 · `mapaBox` 5489 · `mapaPainelInfo` 5490
`mapaCheckinAviso` 5491 · `mapaCardEquipe` 5493 · `mapaCardHistorico` 5497 · `vrfTabs` 5724 · `vrfPainel` 5727
`vrfRespNome` 5731 · `vrfObs` 5732 · `vrfCameraInput` 5736 · `vrfNotaTxt` 6001 · `vrfNovaObraNome` 6183
`vrfNovaObraEndereco` 6184 · `vrfMapaBox` 6281 · `vrfNome` 6416 · `vrfEndereco` 6417 · `vrfMeta` 6418
`vrfAndaresList` 6420 · `vrfMissaoTabs` 6469 · `vrfMissaoAndarAtual` 6470 · `vrfMissaoSteps` 6471
`diagStatus` 6902 · `diagTamanhos` 6905 · `diagAparelho` 6907 · `diagLogBody` 6909 · `moduloNome` 6987
`moduloDesc` 6988 · `novaCategoriaPreco` 7093 · `notaPrestador` 7199 · `notaValor` 7200 · `notaObs` 7202
`finPeriodo` 7245 · `finHierarquiaCard` 7257 · `tNome` 7344 · `tUid` 7348 · `modCardSplit` 7353
`tSplit` 7354 · `modCardVrf` 7359 · `tVrf` 7360 · `conviteCodigoInput` 7497 · `curOverlay` 7681
`tourBackdrop` 7951 · `tourSpot` 7952 · `tourCard` 7953 · `oCliente` 8024 · `clientesList` 8025
`oEndereco` 8026 · `oTipo` 8028 · `oTecnico` 8031 · `oData` 8034 · `oHora` 8035 · `oSplits` 8037 · `oObs` 8038
`notaGestor` 8150 · `osValor` 8156 · `osValorStatus` 8157 · `mCliente` 8205 · `mEndereco` 8207 · `mData` 8209
`mTecnico` 8210 · `mTipo` 8213 · `mRecorrencia` 8214 · `mObs` 8216 · `meData` 8299 · `meTipo` 8306
`meRecorrencia` 8309 · `meEndereco` 8314 · `meObs` 8315 · `cNome` 8403 · `cEndereco` 8404 · `cContato` 8405
`gpsLabel` 8880 · `tfNome` 9224 · `tfDesc` 9225 · `tfTec` 9226 · `tfMax` 9227 · `tfNotas` 9229
`tarefaNota` 9321 · `btnTarefaCheckin` 9332 · `tarefaCamInput` 9345 · `coordMapaBox` 9452
`equipPanelArea` 9544 · `checklistArea` 9551 · `sigCanvas` 9558 · `pendConcluir` 9562 · `btnConcluir` 9563
`pubLinkInput` 10078 · `pubZoom` 10328 · `pubZoomImg` 10328

## Classes CSS (onde são declaradas)

`.logo-img` 62 · `.splash-img` 65 · `.login-logo-wrap` 70 · `.login-logo-img` 71 · `.login-box` 73
`.login-field` 75 · `.btn-entrar` 81 · `.login-hint` 84 · `.sidebar` 93 · `.sidebar-header` 94
`.sidebar-logo-img` 95 · `.sidebar-nav` 97 · `.nav-section-label` 98 · `.nav-item` 99 · `.nav-ico` 103
`.nav-badge` 104 · `.sidebar-footer` 106 · `.sidebar-user` 107 · `.user-avatar` 108 · `.user-meta` 109
`.btn-sair` 112 · `.main` 117 · `.topbar` 119 · `.topbar-left` 120 · `.btn-hamburger` 121
`.topbar-title` 122 · `.topbar-sub` 123 · `.topbar-right` 124 · `.topbar-date` 125 · `.view-toggle` 127
`.content` 131 · `.view` 140 · `.page-head` 145 · `.page-title` 146 · `.page-desc` 147 · `.btn` 149
`.btn-primary` 150 · `.btn-gold` 152 · `.btn-ghost` 154 · `.btn-danger` 156 · `.btn-sm` 158
`.stats-grid` 162 · `.stat` 163 · `.stat-label` 169 · `.stat-num` 170 · `.two-col` 173 · `.card` 175
`.card-pad` 176 · `.card-head` 178 · `.filters` 182 · `.fbtn` 183 · `.os-grid` 187 · `.os-card` 188
`.os-card-top` 195 · `.os-client` 196 · `.os-addr` 197 · `.badge` 199 · `.b-pendente` 201 · `.b-andamento` 202
`.b-concluida` 203 · `.b-atrasada` 204 · `.b-revisao` 205 · `.os-meta` 207 · `.os-meta-i` 208 · `.etapas` 211
`.etapa` 212 · `.etapa-bar` 213 · `.etapa-lbl` 216 · `.empty` 220 · `.tech-row` 225 · `.tech-av` 227
`.tech-info` 228 · `.tech-nm` 229 · `.tech-st` 230 · `.hist-pessoa` 231 · `.hist-chev` 234
`.hist-eventos` 236 · `.hist-evento` 237 · `.hist-evento-btn` 239 · `.hist-ver` 241 · `.hist-semlocal` 242
`.mapa-checkin` 243 · `.mk-checkin` 246 · `.tech-live` 247 · `.tech-off` 248 · `.fg` 251 · `.frow` 256
`.overlay` 259 · `.modal` 261 · `.modal-head` 263 · `.modal-body` 265 · `.modal-foot` 267 · `.toast` 270
`.lightbox` 277 · `.leaflet-container` 283 · `.vrf-placeholder` 286 · `.set-row` 292 · `.set-info` 294
`.switch` 296 · `.slider` 298 · `.ico` 304 · `.ico-sm` 305 · `.ico-lg` 306 · `.navbar` 309
`.navbar-logo` 310 · `.navbtn` 312 · `.navbtn-lbl` 317 · `.navbtn-badge` 318 · `.navbar-spacer` 319
`.navbtn-menu` 320 · `.float-menu-btn` 339 · `.float-menu-options` 345 · `.float-menu-opt` 347
`.fmo-lbl` 353 · `.float-menu-backdrop` 356 · `.fab` 359 · `.mod-grid` 403 · `.mod-card` 404 · `.chk-item` 417
`.chk-row` 419 · `.chk-cam` 420 · `.chk-arrow` 421 · `.chk-foto` 423 · `.bemvindo` 427 · `.bv-hero` 428
`.bv-title` 429 · `.bv-sub` 430 · `.bv-cards` 431 · `.bv-card` 432 · `.bv-card-ico` 434 · `.bv-card-name` 436
`.bv-card-desc` 437 · `.bv-card-go` 438 · `.bv-links` 441 · `.bv-link` 442 · `.vrf-dash-card` 446
`.vrf-dash-left` 448 · `.vrf-dash-tag` 449 · `.vrf-dash-nome` 451 · `.vrf-dash-meta` 452 · `.vrf-dash-pct` 453
`.vrf-dash-go` 454 · `.vrf-rel-resumo` 462 · `.vrf-rel-resumo-info` 464 · `.vrf-rel-resumo-go` 467
`.vrf-checkin-card` 471 · `.vrf-ci-ico` 473 · `.vrf-ci-info` 475 · `.vrf-checkin-item` 479
`.vrf-ci-badge` 481 · `.vrf-ci-item-info` 483 · `.vrf-missao-tabs` 488 · `.fbtn-badge` 491
`.vrf-missao-andar-atual` 492 · `.vrf-mis-grupo` 497 · `.vrf-mis-grupo-head` 498 · `.vrf-fotos-grid` 502
`.vrf-foto-card` 503 · `.vrf-foto-cap` 506 · `.vrf-foto-prest` 507 · `.vrf-foto-etapa` 509
`.vrf-foto-fase` 510 · `.vrf-foto-nota` 511 · `.vrf-andar-lista` 519 · `.vrf-andar-lista-card` 520
`.vrf-al-top` 522 · `.vrf-al-nome` 523 · `.vrf-al-pct` 524 · `.vrf-al-meta` 525 · `.vrf-al-abrir` 528
`.vrf-section-label` 532 · `.vrf-hero` 533 · `.vrf-hero-label` 535 · `.vrf-hero-pct` 536
`.vrf-hero-ring` 538 · `.vrf-hero-ring-in` 539 · `.vrf-hero-meta` 541 · `.vrf-floors` 544
`.vrf-floor-card` 545 · `.vrf-fc-head` 547 · `.vrf-fc-name` 548 · `.vrf-fc-pct` 549 · `.vrf-fc-meta` 550
`.vrf-bar` 554 · `.vrf-bar-fill` 555 · `.vrf-rel-item` 557 · `.vrf-rel-data` 559 · `.vrf-rel-info` 560
`.vrf-rel-pct` 562 · `.modal-wide` 565 · `.vrf-andar-prog` 566 · `.vrf-fase` 567 · `.vrf-fase-head` 568
`.vrf-fase-pct` 569 · `.vrf-fase-etapas` 570 · `.vrf-etapa` 571 · `.vrf-etapa-row` 573 · `.vrf-etapa-chk` 574
`.vrf-etapa-lbl` 576 · `.vrf-etapa-fotos` 577 · `.vrf-etapa-nota` 579 · `.vrf-etapa-gallery` 580
`.vrf-andar-row` 584 · `.vrf-andar-del` 586 · `.vrf-mfase` 590 · `.vrf-mfase-head` 591 · `.vrf-mstep` 592
`.vrf-mstep-chk` 595 · `.vrf-tec-bar` 599 · `.vrf-tec-bar-top` 600 · `.vrf-tec-pct` 601 · `.vrf-tabs` 603
`.vrf-tab` 605 · `.vrf-phase` 612 · `.vrf-ph` 613 · `.vrf-ph-num` 614 · `.vrf-ph-name` 615
`.vrf-ph-count` 616 · `.vrf-steps` 617 · `.vrf-step` 618 · `.vrf-step-box` 621 · `.vrf-step-ck` 622
`.vrf-step-body` 624 · `.vrf-step-txt` 625 · `.vrf-mdot` 626 · `.vrf-step-note` 627 · `.vrf-step-photos` 629
`.vrf-step-acts` 631 · `.vrf-act` 632 · `.vrf-act-badge` 635 · `.vrf-step-expand` 638 · `.vrf-step-prompt` 640
`.vrf-step-ebtns` 642 · `.vrf-ebtn` 643 · `.vrf-mis-card` 649 · `.vrf-mis-hdr` 650 · `.vrf-mis-title` 651
`.vrf-mis-badge` 653 · `.vrf-mis-desc` 654 · `.vrf-mis-stats` 655 · `.vrf-mis-steps` 656 · `.vrf-mis-step` 657
`.vrf-mis-chk` 659 · `.vrf-mis-txt` 661 · `.vrf-mis-fase` 662 · `.vrf-envio` 665 · `.btn-block` 666
`.statusbar-fill` 673 · `.backdrop` 674 · `.sync-btn` 694 · `.diag-status` 702 · `.diag-log` 703
`.diag-row` 704 · `.diag-dot` 706 · `.diag-hora` 712 · `.diag-msg` 713 · `.diag-empty` 714 · `.pend-box` 716
`.pend-titulo` 717 · `.pend-lista` 718 · `.pend-resto` 719 · `.diag-tam` 721 · `.diag-tam-nome` 723
`.diag-tam-kb` 724 · `.diag-barra` 725 · `.sync-alerta` 730 · `.sync-alerta-ico` 734 · `.sync-alerta-txt` 735
`.sync-alerta-acao` 736 · `.versao-nova` 740 · `.versao-nova-ico` 747 · `.versao-nova-txt` 748
`.versao-nova-motivo` 751 · `.versao-nova-btn` 754 · `.versao-nova-spin` 758 · `.tf-item` 786 · `.tf-top` 787
`.tf-nome` 788 · `.tf-status` 789 · `.tf-desc` 793 · `.tf-meta` 794 · `.tf-acts` 797 · `.tf-fotos-grid` 798
`.tf-foto` 799 · `.tf-foto-x` 801 · `.tf-checkin-hist` 802 · `.tf-checkin-dia` 803 · `.live-dot` 807
`.live-status` 808 · `.live-status-txt` 809 · `.live-hint` 812 · `.mk-live` 813 · `.avatar-marker` 818
`.avatar-marker-svg` 819 · `.avatar-marker-tag` 820 · `.avatar-andando` 823 · `.mapa-painel` 826
`.mapa-painel-head` 827 · `.mapa-painel-acoes` 828 · `.mapa-painel-btn` 829 · `.mapa-painel-body` 831
`.pub-link-box` 834 · `.foto-ausente` 837 · `.foto-mini` 838 · `.foto-mini-wrap` 839 · `.foto-mini-dica` 840
`.pub-token-fim` 842 · `.pub-top` 847 · `.pub-top-in` 848 · `.pub-marca` 849 · `.pub-marca-n` 850
`.pub-marca-s` 851 · `.pub-live` 852 · `.pub-wrap` 854 · `.pub-load` 855 · `.pub-erro` 856 · `.pub-card` 859
`.pub-sub` 861 · `.pub-pill` 862 · `.pub-info` 865 · `.pub-prog-l` 866 · `.pub-prog-bar` 868 · `.pub-fase` 870
`.pub-fase-h` 871 · `.pub-fase-bar` 874 · `.pub-et` 876 · `.pub-et-top` 879 · `.pub-et-mk` 880
`.pub-et-lbl` 883 · `.pub-et-nota` 884 · `.pub-et-img` 885 · `.pub-et-mais` 886 · `.pub-nota-corte` 887
`.pub-foot` 888 · `.pub-zoom` 889 · `.tour-backdrop` 894 · `.tour-spot` 895 · `.tour-card` 896
`.tour-dots` 899 · `.tour-dot` 900 · `.tour-foot` 902 · `.tour-foot-right` 903 · `.tour-skip` 904
`.tour-back` 906 · `.tour-next` 908 · `.btn-tour` 910
