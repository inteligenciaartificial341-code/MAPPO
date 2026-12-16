<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **12.618 linhas** e **792 KB** — ler o arquivo inteiro custa ~232 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

**Como usar:** ache o nome aqui, pegue a linha, e abra só o trecho (`sed -n '1200,1260p' index.html`). Nunca leia o arquivo inteiro para localizar algo.

**O que este mapa NÃO faz:** ele não diz o que o código faz. Decidir pelo mapa sem abrir a função é pior que deduzir a partir do código — é deduzir sem nem ter lido.

| | |
|---|---|
| Funções | 565 |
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
`TUTORIAL GUIADO (coach-marks/spotlight) — Story 17` 943 · `VRF — estrutura de dados de obra` 4997
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 5542 · `DASHBOARD` 6262 · `ORDENS` 6403
`CLIENTES` 6458 · `MANUTENÇÕES` 6547 · `MAPA` 6578 · `SPLITS` 6646 · `VRF (placeholder pra integração)` 6674
`CONFIG` 7951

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
`_pushOSSemFotos` 3742 · `_pushTarefasSemFotos` 3815 · `_doPush` 3910 · `_doPushAgora` 3917 · `_idAppend` 3999
`_mergeLista` 4002 · `_mergeItens` 4018 · `_mergeLeafs` 4042 · `_confirmarEnvio` 4061 · `_mergeMapa` 4093
`_reancorarExecOS` 4111 · `_execucaoAberta` 4120 · `_aplicarNaMemoria` 4123 · `_ehChaveDeSync` 4167
`_aplicarShardFotos` 4173 · `_aplicarLegadoFotos` 4205 · `_limparPubVazados` 4230 · `_naFilaSync` 4254
`_aplicarOSComFotos` 4266 · `_aplicarListaOS` 4276 · `_aplicarTarefasComFotos` 4298 · `fbApply` 4320
`fbOnRemoteChange` 4406 · `fbStartListeners` 4476 · `_vigiarMembership` 4535 · `_remoteMs` 4550
`fbStopListeners` 4556 · `fbPullAll` 4559 · `fbSeedFromLocal` 4578 · `initSync` 4613 · `_semAutenticacao` 4642
`_voltarAoLogin` 4675 · `fbBoot` 4685 · `fbLog` 4698 · `renderDiagTamanhos` 4709 · `renderDiagAparelho` 4792
`renderDebugLogs` 4836 · `syncManual` 4849 · `saveTecnicos` 4913 · `nomesTecnicos` 4914 · `getTecnico` 4915
`avatarDoTecnico` 4927 · `setMeuAvatar` 4928 · `svgIco` 4986

**VRF — estrutura de dados de obra**

`saveVrfFasesConfig` 5021 · `_garantirVrfFasesConfig` 5022 · `vrfFasesAtuais` 5028
`vrfTotalEtapasAtuais` 5031 · `vrfObraAtual` 5050 · `vrfResolverObraAtual` 5056 · `_vrfPertenceObra` 5073
`_vrfPertenceObraAtual` 5074 · `_novoIdAndar` 5077 · `_novoIdObra` 5078 · `vrfObrasDoTecnico` 5099
`vrfObrasPermitidas` 5105 · `vrfTemAtividadeObras` 5112 · `vrfProgGeralObras` 5115
`_vrfResumoDashObras` 5120 · `registrarHistoricoLocalizacao` 5139 · `saveTarefas` 5154 · `saveLive` 5156
`saveVrfFotosMeta` 5158 · `vrfFotoPrestador` 5159 · `vrfMissaoAndar` 5175 · `vrfMissaoTotal` 5176
`vrfMissaoInclui` 5177 · `saveVrfObra` 5179 · `saveVrfProgresso` 5180 · `saveVrfFotos` 5181
`saveVrfNotas` 5182 · `vrfProgAndar` 5185 · `vrfProgObra` 5194 · `vrfProgGeral` 5204 · `vrfProgFase` 5205
`vrfCorProg` 5211 · `saveChecklistConfig` 5272 · `_fallbackChecklistRamo` 5282 · `ehManutencao` 5288
`checklistDoTipo` 5289 · `corrigirChecklistSeVazio` 5297 · `savePrecoConfig` 5346 · `_fallbackPrecoRamo` 5353
`_garantirPrecoConfig` 5360 · `_precoCfgExibicao` 5364 · `_normTipo` 5367 · `valorDoTipo` 5372
`_moduloDefaultParaRamo` 5390 · `saveModuloConfig` 5395 · `_fallbackModuloRamo` 5398
`_garantirModuloConfig` 5404 · `moduloSplitAtual` 5411 · `_aplicarModuloVocabulario` 5418 · `saveOS` 5448
`saveClientes` 5449 · `saveManut` 5450 · `saveSettings` 5451 · `saveSession` 5452 · `saveFinanceiroNotas` 5453
`fazerLogin` 5459 · `entrarApp` 5474

**HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento**

`renderTecnicoHome` 5543 · `injetarIcones` 5640 · `getNavItems` 5652 · `montarNavbar` 5693
`montarFloatMenu` 5708 · `floatMenuNav` 5719 · `toggleFloatMenu` 5725 · `_encerrarPorAcessoRemovido` 5739
`logout` 5759 · `compartilharApp` 5782 · `abrirAvaliarApp` 5836 · `_renderAvalNotas` 5856
`_setAvalNota` 5861 · `enviarFeedbackApp` 5866 · `nav` 5910 · `ajustarNavbarContexto` 5931
`openSidebar` 5940 · `closeSidebar` 5941 · `setView` 5944 · `toast` 5964 · `fmtDate` 5974 · `fmtMoeda` 5975
`_parseMoeda` 5981 · `escapeHtml` 6006 · `escJsAttr` 6016 · `_ehHostDeMapa` 6026 · `_podarFimDaUrl` 6048
`urlDeMapaNoTexto` 6061 · `abrirMapaDaOS` 6082 · `_btnMapaOS` 6109 · `hoje` 6113 · `openLightbox` 6117
`toggleChkFoto` 6129 · `closeLightbox` 6135 · `updateDate` 6136 · `statusReal` 6137 · `etapaAtual` 6138
`aplicarMenuTecnico` 6152 · `_renderViewConteudo` 6165 · `renderView` 6243 · `atualizarBadges` 6248

**DASHBOARD**

`vrfTemAtividade` 6265 · `_vrfResumoDash` 6271 · `renderBemVindoGestor` 6274 · `cardVRFdash` 6304
`renderDashboard` 6325 · `renderEquipeMini` 6378 · `renderManutMini` 6390

**ORDENS**

`renderOrdens` 6404 · `setFilter` 6416 · `renderOSGrid` 6418 · `osCardHTML` 6431

**CLIENTES**

`renderClientes` 6459

**MANUTENÇÕES**

`renderManutencoes` 6548 · `manutCardHTML` 6560

**MAPA**

`renderMapa` 6579 · `renderHistoricoLocalizacao` 6615 · `_histLocToggle` 6644

**SPLITS**

`renderSplits` 6647

**VRF (placeholder pra integração)**

`renderVRF` 6675 · `vrfCheckinHoje` 6682 · `vrfCardCheckin` 6686 · `vrfFazerCheckin` 6706
`vrfSalvarCheckin` 6725 · `renderVRFtecnico` 6742 · `vrfMissaoProgresso` 6802 · `vrfSetTab` 6811
`vrfRenderMissaoPainel` 6820 · `vrfRenderAndarPainel` 6865 · `vrfToggleTec` 6918 · `vrfAtualizarTabs` 6930
`vrfAbrirCamera` 6944 · `_assinaturaComprimida` 6955 · `vrfComprimirImagem` 6983 · `vrfSetupCamera` 7044
`vrfAbrirNota` 7086 · `vrfSalvarNota` 7098 · `vrfVerFoto` 7109 · `vrfExcluirFoto` 7122
`vrfRelatoriosAtivos` 7134 · `vrfRemoverRelatorio` 7135 · `vrfEnviarRelatorio` 7152 · `renderVRFgestor` 7164
`renderVRFobras` 7250 · `renderVRFsemAcesso` 7278 · `vrfNovaObraModal` 7282 · `vrfCriarObra` 7294
`vrfSelecionarObra` 7316 · `renderVRFandares` 7327 · `renderVRFrelatorios` 7361 · `renderVRFmapa` 7380
`initVRFmapa` 7403 · `vrfCentralizarMapa` 7431 · `renderVRFfotos` 7436 · `vrfVerFotoDetalhe` 7473
`vrfMissaoResumo` 7495 · `vrfConfigObra` 7514 · `vrfAddAndar` 7536 · `vrfRemoverAndar` 7540
`vrfRenomearAndar` 7552 · `vrfSalvarObra` 7553 · `vrfConfigMissao` 7567 · `vrfMissaoTab` 7587
`vrfRenderMissaoSteps` 7592 · `vrfToggleMissao` 7611 · `vrfSalvarMissao` 7625 · `vrfAbrirAndar` 7632
`vrfToggleEtapa` 7677 · `carregarJsPDF` 7688 · `exportarPDFos` 7706 · `gerarPDFos` 7716
`vrfExportarPDF` 7827 · `gerarPDFandar` 7840

**CONFIG**

`renderConfig` 7952 · `toggleSet` 8028 · `setField` 8029 · `_templateRamoFallback` 8044
`_garantirChecklistConfig` 8052 · `_checklistCfgExibicao` 8056 · `renderChecklistConfig` 8059
`editarItemChecklist` 8078 · `removerItemChecklist` 8089 · `adicionarItemChecklist` 8098
`renderModuloConfig` 8119 · `salvarModuloConfig` 8127 · `renderVrfFasesConfig` 8152 · `editarEtapaVrf` 8174
`removerEtapaVrf` 8190 · `adicionarEtapaVrf` 8224 · `renderPrecoConfig` 8245 · `editarPrecoCategoria` 8262
`removerPrecoCategoria` 8273 · `adicionarPrecoCategoria` 8280 · `setFinanceiroPeriodo` 8305
`_dentroDoPeriodo` 8306 · `_rotuloPeriodo` 8317 · `financeiroResumo` 8321 · `renderFinanceiroHierarquia` 8338
`renderFinanceiroNotas` 8372 · `removerNotaFinanceira` 8393 · `adicionarNotaFinanceira` 8404
`renderFinanceiro` 8423 · `_reconciliarEquipe` 8458 · `renderEquipeConfig` 8503 · `openModalTecnico` 8538
`_vincularAcessoTecnico` 8597 · `_gerarCodigoConvite` 8618 · `_conviteExpirado` 8640
`gerarConviteTecnico` 8644 · `revogarConviteTecnico` 8690 · `_revogarConviteSeExistir` 8718
`_mostrarModalConvite` 8735 · `_copiarConviteCodigo` 8757 · `_atualizarNomeMembro` 8776
`_renomearTecnicoEmDados` 8797 · `salvarTecnico` 8815 · `removerTecnico` 8878 · `toggleModuloTec` 8921
`toggleObraTec` 8948 · `emptyState` 8965 · `diasAte` 8966 · `getTecnicoLoc` 8967 · `showModal` 8972
`closeModal` 8978 · `_temTourVisto` 9106 · `_gravarTourVisto` 9115 · `_temTourViewVisto` 9126
`_gravarTourViewVisto` 9132 · `_tourAlvoCandidatos` 9155 · `_tourElExiste` 9159
`_tourAdiarReposicaoAposAbrirSidebar` 9175 · `_tourAdiarReposicaoAposAbrirFloatMenu` 9192
`_tourElVisivel` 9212 · `_tourExisteProximoVisivel` 9243 · `_tourExisteAnteriorVisivel` 9247
`_tourIniciar` 9252 · `_tourIniciarView` 9263 · `_tourEntrarView` 9280 · `_tourAvancar` 9298
`_tourMostrarPasso` 9307 · `_tourReposicionar` 9354 · `_tourFechar` 9380 · `openModalOS` 9404 · `criarOS` 9430
`_selectTecnicoReatribuir` 9474 · `reatribuirOS` 9489 · `openDetalhe` 9500 · `salvarNota` 9591
`salvarValorOS` 9595 · `excluirOS` 9606 · `revisarOS` 9607 · `openModalManut` 9610 · `criarManut` 9635
`salvarManutEdicao` 9658 · `_reofereceAgenda` 9689 · `openModalManutEdit` 9708 · `excluirManut` 9745
`concluirManut` 9746 · `criarOSdeManut` 9757 · `agendarProximaManut` 9762 · `_clienteUniao` 9769
`_normNome` 9786 · `_clienteNomeEmUso` 9797 · `_clienteGrafias` 9813 · `_clienteNomeEmUsoAoCriar` 9835
`openModalCliente` 9852 · `_clienteContagem` 9870 · `_confirmarFusaoCliente` 9880 · `_avisarFalhaCliente` 9896
`_aplicarCliente` 9926 · `criarCliente` 10009 · `_clienteFixado` 10061 · `menuCliente` 10065
`selecionarVariosClientes` 10113 · `excluirCliente` 10124 · `fixarCliente` 10166
`openHistoricoCliente` 10207 · `abrirGoogleAgenda` 10236 · `_painelMapaConteudoHtml` 10260
`_renderPainelMapa` 10285 · `abrirPainelMapa` 10302 · `fecharPainelMapa` 10308
`toggleColapsoPainelMapa` 10309 · `_carregarAvatarSvg` 10315 · `_avatarMarkerHtml` 10332 · `initMapa` 10342
`atualizarMarcadores` 10352 · `loadLeaflet` 10434 · `renderTecnicoApp` 10455 · `meuAvatarBtnLabel` 10482
`abrirEscolhaAvatar` 10485 · `escolherMeuAvatar` 10502 · `secTec` 10509 · `afterTecnicoRender` 10522
`_temConsentimentoGPS` 10542 · `_gravarConsentimentoGPS` 10551 · `_distM` 10559 · `ultimoCheckinHojeTs` 10567
`meuLive` 10591 · `liveAtivo` 10592 · `liveRestanteMs` 10593 · `fmtDuracaoMs` 10594 · `toggleGPS` 10600
`toggleLive` 10601 · `_mostrarConsentimentoGPS` 10608 · `_confirmarConsentimentoGPS` 10621
`iniciarLive` 10628 · `pararLive` 10663 · `_ligarWatchLive` 10675 · `liveRegistrarPonto` 10684
`_pedirWakeLock` 10708 · `_soltarWakeLock` 10716 · `_ligarGuardaLive` 10722 · `retomarLiveSePreciso` 10733
`salvarPosicao` 10750 · `msgErroGPS` 10756 · `updateGPSLabel` 10764 · `liveBlocoHTML` 10772
`getExecTarefa` 10793 · `renderTarefas` 10796 · `renderTarefasGestor` 10801 · `openModalTarefa` 10831
`salvarTarefa` 10850 · `excluirTarefa` 10867 · `verTarefaDetalhe` 10874 · `renderTarefasTecnico` 10897
`abrirTarefa` 10923 · `voltarTarefa` 10924 · `rerenderTarefaExec` 10925 · `renderExecTarefa` 10927
`setupTarefaCam` 10969 · `tarefaRemoverFoto` 11009 · `tarefaSalvarNota` 11022 · `tarefaCheckin` 11030
`tarefaFinalizarCheckin` 11052 · `abrirMapaCoord` 11071 · `tarefaCheckinHoje` 11094 · `concluirTarefa` 11099
`_lembrarExecucao` 11120 · `_esquecerExecucao` 11124 · `_retomarExecucaoSePreciso` 11128
`abrirExecucao` 11140 · `renderExecucao` 11150 · `switchEquipTab` 11204 · `updEquip` 11225
`onEquipFoto` 11226 · `renderChecklistExec` 11252 · `toggleCheck` 11280 · `onCheckFoto` 11289
`execCheckin` 11304 · `finalizarCheckin` 11326 · `initSigCanvas` 11336 · `limparSig` 11348
`_pendenciasParaConcluir` 11354 · `verificarConcluir` 11378 · `execConcluir` 11393 · `saveExecOS` 11411
`voltarExec` 11412 · `renderManutTecnico` 11415 · `startNotifChecker` 11437 · `checkManutencoes` 11463
`notificarNavegador` 11481 · `enviarEmailManut` 11488 · `enviarSMSManut` 11489 · `agendarLonge` 11509
`cancelarLonge` 11518 · `_pubToken` 11522 · `pubURL` 11529 · `_thumbKey` 11530 · `_thumb` 11535
`pubPayloadOS` 11559 · `pubPayloadObra` 11589 · `publicarAcompanhamento` 11646 · `_precisaNovoToken` 11671
`gerarLinkOS` 11677 · `conferirLinkNoServidor` 11697 · `gerarLinkObra` 11715 · `abrirModalLink` 11725
`revogarLink` 11793 · `emitirEnderecoNovo` 11816 · `marcarLinkEnviado` 11839 · `copiarLinkPub` 11848
`agendarRepublicacao` 11868 · `republicarAtivos` 11873 · `_pubRotaToken` 11896 · `_mostrarLinkAntigo` 11904
`iniciarModoPublico` 11923 · `_pubOuvirToken` 11945 · `renderPublicoErro` 11987 · `_pubStatusLbl` 11991
`renderPublico` 11994 · `pubZoom` 12054 · `_lerMarcaRecarga` 12150 · `_marcarRecarga` 12165
`_campoComTextoNaoSalvo` 12182 · `_porQueNaoRecarregarAgora` 12198 · `_recarregarQuandoSeguro` 12248
`_motivoParaPessoa` 12298 · `_pedidoDaFaixa` 12316 · `_logFaixa` 12324 · `_recarregarPorFaltaDeNuvem` 12338
`_tentarDeNovoPelaFaixa` 12370 · `_acenderFaixaVersao` 12400 · `_desenharIconeVersao` 12421
`_medirAvisoVersao` 12436 · `_mostrarMotivoVersao` 12456 · `_devolverBotaoAtualizar` 12465
`_esperarResolve` 12481 · `_apressarAtualizacao` 12495 · `_avisarVersaoNova` 12531
`_avisarVersaoVelhaPorErro` 12544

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
`_proximaTentativaLeitura` 3603 · `_filaSync` 4253 · `fbUnsubs` 4475 · `_avisouSessaoExpirada` 4671
`_fbLogs` 4697 · `tecnicos` 4912 · `AVATAR_IDS` 4925 · `avataresTecnicos` 4926 · `ICONS` 4940
`NAV_ITEMS` 4989 · `VRF_FASES` 4998 · `VRF_TOTAL_ETAPAS` 5010 · `vrfFasesConfig` 5020 · `vrfObras` 5041
`vrfObraAtualId` 5049 · `_mudouNaMigracaoTecVrfObras` 5088 · `vrfProgresso` 5128 · `vrfFotos` 5129
`vrfNotas` 5130 · `vrfRelatorios` 5131 · `vrfCheckins` 5132 · `localizacaoHistorico` 5138 · `tarefas` 5153
`liveTracks` 5155 · `vrfFotosMeta` 5157 · `vrfFloorTab` 5163 · `CHECKLIST_BASE` 5215 · `CHECKLIST_MANUT` 5227
`CHECKLIST_PREDIAL_BASE` 5237 · `CHECKLIST_PREDIAL_MANUT` 5249 · `RAMO_TEMPLATES` 5261
`checklistConfig` 5271 · `PRECO_TEMPLATES` 5318 · `precoConfig` 5345 · `moduloConfig` 5394 · `ETAPAS` 5430
`ETAPA_LBL` 5431 · `session` 5434 · `osList` 5435 · `clientes` 5436 · `manutencoes` 5437 · `settings` 5438
`financeiroNotas` 5439 · `currentView` 5440 · `currentFilter` 5441 · `currentDetailId` 5442
`mapaInstance` 5443 · `mapaMarkers` 5444 · `mapaTrails` 5445 · `_encerrandoPorRemocao` 5738
`_compartilhando` 5781 · `_avalNota` 5835 · `VIEW_META` 5891 · `navbarContexto` 5930 · `_TLD_GOOGLE` 6025
`_ultimoMapaId` 6081 · `_histLocAbertos` 6643 · `_vrfFotoTarget` 6943 · `_fotoEmProcessamento` 6976
`_travaFotoTimer` 6977 · `FOTO_MAX_BYTES` 6981 · `vrfMapaInstance` 7379 · `_vrfMissaoAndarIdx` 7566
`financeiroPeriodo` 8304 · `_reconciliandoEquipe` 8457 · `CONVITE_VALIDADE_MS` 8639 · `_timerFecharModal` 8977
`TOUR_VERSAO` 9003 · `TOUR_GESTOR` 9005 · `TOUR_TECNICO` 9019 · `TOUR_VIEWS_GESTOR` 9036
`TOUR_VIEWS_TECNICO` 9085 · `_tourPassos` 9097 · `_tourIndice` 9098 · `_tourResizeHandler` 9099
`_tourContextoAtual` 9103 · `mapaPainelAberto` 10257 · `mapaPainelColapsado` 10258 · `_avatarSvgCache` 10314
`gpsWatchId` 10530 · `LIVE_DURACAO_MS` 10531 · `LIVE_INTERVALO_MS` 10532 · `LIVE_DIST_MIN_M` 10533
`LIVE_MAX_PONTOS` 10534 · `_liveUltimoReg` 10535 · `_liveWakeLock` 10536 · `_liveGuardTimer` 10537
`GPS_CONSENT_VERSAO` 10541 · `execTarefaId` 10792 · `TF_LABEL` 10794 · `execOS` 11112 · `EXEC_ABERTA` 11119
`sigCtx` 11335 · `PUB_LIMITE_BYTES` 11498 · `PUB_VALIDADE_MS` 11501 · `MAX_TIMEOUT_MS` 11508
`_thumbCache` 11519 · `_pubUltimo` 11520 · `_pubTimer` 11867 · `_pubRota` 12060 · `_TINHA_CONTROLADOR` 12108
`RECARGA_ESPERA_MS` 12109 · `RECARGA_CARENCIA_MS` 12110 · `RECARGA_TETO` 12111 · `RECARGA_MARCA` 12112
`PROCURA_MINIMA_MS` 12113 · `BOTAO_ATUALIZAR_TETO_MS` 12114 · `MOTIVO_PUBLICO` 12118 · `_timerRecarga` 12119
`_timerBotaoAtualizar` 12120 · `_recargaManualPedida` 12121 · `_recargaPedida` 12122
`_ultimoMotivoAdiado` 12123 · `_timerFaixa` 12132 · `_ultimoMotivoFaixa` 12133 · `_ultimaProcura` 12134
`_versaoNovaDetectada` 12143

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
`lightboxImg` 1227 · `modalRoot` 1230 · `tourRoot` 1233 · `avalNotas` 5844 · `avalTexto` 5848
`osGridContainer` 6413 · `mapaBox` 6600 · `mapaPainelInfo` 6601 · `mapaCardEquipe` 6603
`mapaCardHistorico` 6607 · `vrfTabs` 6786 · `vrfPainel` 6789 · `vrfRespNome` 6793 · `vrfObs` 6794
`vrfCameraInput` 6798 · `vrfNotaTxt` 7091 · `vrfNovaObraNome` 7286 · `vrfNovaObraEndereco` 7287
`vrfMapaBox` 7388 · `vrfNome` 7523 · `vrfEndereco` 7524 · `vrfMeta` 7525 · `vrfAndaresList` 7527
`vrfMissaoTabs` 7577 · `vrfMissaoAndarAtual` 7578 · `vrfMissaoSteps` 7579 · `diagStatus` 8017
`diagTamanhos` 8020 · `diagAparelho` 8022 · `diagLogBody` 8024 · `moduloNome` 8123 · `moduloDesc` 8124
`novaCategoriaPreco` 8258 · `notaPrestador` 8378 · `notaValor` 8379 · `notaObs` 8381 · `finPeriodo` 8429
`finHierarquiaCard` 8441 · `tNome` 8545 · `tUid` 8549 · `modCardSplit` 8554 · `tSplit` 8555
`modCardVrf` 8560 · `tVrf` 8561 · `conviteCodigoInput` 8745 · `curOverlay` 8972 · `tourBackdrop` 9317
`tourSpot` 9318 · `tourCard` 9319 · `oCliente` 9408 · `clientesList` 9409 · `oEndereco` 9410 · `oTipo` 9412
`oTecnico` 9415 · `oData` 9418 · `oHora` 9419 · `oSplits` 9421 · `oObs` 9422 · `notaGestor` 9547
`osValor` 9553 · `osValorStatus` 9554 · `mCliente` 9615 · `mEndereco` 9617 · `mData` 9619 · `mTecnico` 9620
`mTipo` 9623 · `mRecorrencia` 9624 · `mObs` 9626 · `meData` 9715 · `meTipo` 9722 · `meRecorrencia` 9725
`meEndereco` 9730 · `meObs` 9731 · `cNome` 9858 · `cEndereco` 9859 · `cContato` 9860 · `gpsLabel` 10474
`tfNome` 10837 · `tfDesc` 10838 · `tfTec` 10839 · `tfMax` 10840 · `tfNotas` 10842 · `tarefaNota` 10934
`btnTarefaCheckin` 10945 · `tarefaCamInput` 10958 · `coordMapaBox` 11075 · `equipPanelArea` 11172
`checklistArea` 11179 · `sigCanvas` 11186 · `pendConcluir` 11190 · `btnConcluir` 11191 · `pubLinkInput` 11767
`pubZoom` 12052 · `pubZoomImg` 12052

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
