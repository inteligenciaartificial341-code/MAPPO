<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **12.630 linhas** e **794 KB** — ler o arquivo inteiro custa ~232 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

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
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 5542 · `DASHBOARD` 6268 · `ORDENS` 6409
`CLIENTES` 6464 · `MANUTENÇÕES` 6553 · `MAPA` 6584 · `SPLITS` 6652 · `VRF (placeholder pra integração)` 6680
`CONFIG` 7959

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
`_setAvalNota` 5861 · `enviarFeedbackApp` 5866 · `nav` 5910 · `ajustarNavbarContexto` 5937
`openSidebar` 5946 · `closeSidebar` 5947 · `setView` 5950 · `toast` 5970 · `fmtDate` 5980 · `fmtMoeda` 5981
`_parseMoeda` 5987 · `escapeHtml` 6012 · `escJsAttr` 6022 · `_ehHostDeMapa` 6032 · `_podarFimDaUrl` 6054
`urlDeMapaNoTexto` 6067 · `abrirMapaDaOS` 6088 · `_btnMapaOS` 6115 · `hoje` 6119 · `openLightbox` 6123
`toggleChkFoto` 6135 · `closeLightbox` 6141 · `updateDate` 6142 · `statusReal` 6143 · `etapaAtual` 6144
`aplicarMenuTecnico` 6158 · `_renderViewConteudo` 6171 · `renderView` 6249 · `atualizarBadges` 6254

**DASHBOARD**

`vrfTemAtividade` 6271 · `_vrfResumoDash` 6277 · `renderBemVindoGestor` 6280 · `cardVRFdash` 6310
`renderDashboard` 6331 · `renderEquipeMini` 6384 · `renderManutMini` 6396

**ORDENS**

`renderOrdens` 6410 · `setFilter` 6422 · `renderOSGrid` 6424 · `osCardHTML` 6437

**CLIENTES**

`renderClientes` 6465

**MANUTENÇÕES**

`renderManutencoes` 6554 · `manutCardHTML` 6566

**MAPA**

`renderMapa` 6585 · `renderHistoricoLocalizacao` 6621 · `_histLocToggle` 6650

**SPLITS**

`renderSplits` 6653

**VRF (placeholder pra integração)**

`renderVRF` 6681 · `vrfCheckinHoje` 6688 · `vrfCardCheckin` 6692 · `vrfFazerCheckin` 6712
`vrfSalvarCheckin` 6731 · `renderVRFtecnico` 6748 · `vrfMissaoProgresso` 6808 · `vrfSetTab` 6817
`vrfRenderMissaoPainel` 6826 · `vrfRenderAndarPainel` 6871 · `vrfToggleTec` 6924 · `vrfAtualizarTabs` 6936
`vrfAbrirCamera` 6950 · `_assinaturaComprimida` 6961 · `vrfComprimirImagem` 6989 · `vrfSetupCamera` 7050
`vrfAbrirNota` 7092 · `vrfSalvarNota` 7104 · `vrfVerFoto` 7115 · `vrfExcluirFoto` 7128
`vrfRelatoriosAtivos` 7140 · `vrfRemoverRelatorio` 7141 · `vrfEnviarRelatorio` 7158 · `renderVRFgestor` 7170
`renderVRFobras` 7256 · `renderVRFsemAcesso` 7284 · `vrfNovaObraModal` 7288 · `vrfCriarObra` 7300
`vrfSelecionarObra` 7323 · `renderVRFandares` 7335 · `renderVRFrelatorios` 7369 · `renderVRFmapa` 7388
`initVRFmapa` 7411 · `vrfCentralizarMapa` 7439 · `renderVRFfotos` 7444 · `vrfVerFotoDetalhe` 7481
`vrfMissaoResumo` 7503 · `vrfConfigObra` 7522 · `vrfAddAndar` 7544 · `vrfRemoverAndar` 7548
`vrfRenomearAndar` 7560 · `vrfSalvarObra` 7561 · `vrfConfigMissao` 7575 · `vrfMissaoTab` 7595
`vrfRenderMissaoSteps` 7600 · `vrfToggleMissao` 7619 · `vrfSalvarMissao` 7633 · `vrfAbrirAndar` 7640
`vrfToggleEtapa` 7685 · `carregarJsPDF` 7696 · `exportarPDFos` 7714 · `gerarPDFos` 7724
`vrfExportarPDF` 7835 · `gerarPDFandar` 7848

**CONFIG**

`renderConfig` 7960 · `toggleSet` 8040 · `setField` 8041 · `_templateRamoFallback` 8056
`_garantirChecklistConfig` 8064 · `_checklistCfgExibicao` 8068 · `renderChecklistConfig` 8071
`editarItemChecklist` 8090 · `removerItemChecklist` 8101 · `adicionarItemChecklist` 8110
`renderModuloConfig` 8131 · `salvarModuloConfig` 8139 · `renderVrfFasesConfig` 8164 · `editarEtapaVrf` 8186
`removerEtapaVrf` 8202 · `adicionarEtapaVrf` 8236 · `renderPrecoConfig` 8257 · `editarPrecoCategoria` 8274
`removerPrecoCategoria` 8285 · `adicionarPrecoCategoria` 8292 · `setFinanceiroPeriodo` 8317
`_dentroDoPeriodo` 8318 · `_rotuloPeriodo` 8329 · `financeiroResumo` 8333 · `renderFinanceiroHierarquia` 8350
`renderFinanceiroNotas` 8384 · `removerNotaFinanceira` 8405 · `adicionarNotaFinanceira` 8416
`renderFinanceiro` 8435 · `_reconciliarEquipe` 8470 · `renderEquipeConfig` 8515 · `openModalTecnico` 8550
`_vincularAcessoTecnico` 8609 · `_gerarCodigoConvite` 8630 · `_conviteExpirado` 8652
`gerarConviteTecnico` 8656 · `revogarConviteTecnico` 8702 · `_revogarConviteSeExistir` 8730
`_mostrarModalConvite` 8747 · `_copiarConviteCodigo` 8769 · `_atualizarNomeMembro` 8788
`_renomearTecnicoEmDados` 8809 · `salvarTecnico` 8827 · `removerTecnico` 8890 · `toggleModuloTec` 8933
`toggleObraTec` 8960 · `emptyState` 8977 · `diasAte` 8978 · `getTecnicoLoc` 8979 · `showModal` 8984
`closeModal` 8990 · `_temTourVisto` 9118 · `_gravarTourVisto` 9127 · `_temTourViewVisto` 9138
`_gravarTourViewVisto` 9144 · `_tourAlvoCandidatos` 9167 · `_tourElExiste` 9171
`_tourAdiarReposicaoAposAbrirSidebar` 9187 · `_tourAdiarReposicaoAposAbrirFloatMenu` 9204
`_tourElVisivel` 9224 · `_tourExisteProximoVisivel` 9255 · `_tourExisteAnteriorVisivel` 9259
`_tourIniciar` 9264 · `_tourIniciarView` 9275 · `_tourEntrarView` 9292 · `_tourAvancar` 9310
`_tourMostrarPasso` 9319 · `_tourReposicionar` 9366 · `_tourFechar` 9392 · `openModalOS` 9416 · `criarOS` 9442
`_selectTecnicoReatribuir` 9486 · `reatribuirOS` 9501 · `openDetalhe` 9512 · `salvarNota` 9603
`salvarValorOS` 9607 · `excluirOS` 9618 · `revisarOS` 9619 · `openModalManut` 9622 · `criarManut` 9647
`salvarManutEdicao` 9670 · `_reofereceAgenda` 9701 · `openModalManutEdit` 9720 · `excluirManut` 9757
`concluirManut` 9758 · `criarOSdeManut` 9769 · `agendarProximaManut` 9774 · `_clienteUniao` 9781
`_normNome` 9798 · `_clienteNomeEmUso` 9809 · `_clienteGrafias` 9825 · `_clienteNomeEmUsoAoCriar` 9847
`openModalCliente` 9864 · `_clienteContagem` 9882 · `_confirmarFusaoCliente` 9892 · `_avisarFalhaCliente` 9908
`_aplicarCliente` 9938 · `criarCliente` 10021 · `_clienteFixado` 10073 · `menuCliente` 10077
`selecionarVariosClientes` 10125 · `excluirCliente` 10136 · `fixarCliente` 10178
`openHistoricoCliente` 10219 · `abrirGoogleAgenda` 10248 · `_painelMapaConteudoHtml` 10272
`_renderPainelMapa` 10297 · `abrirPainelMapa` 10314 · `fecharPainelMapa` 10320
`toggleColapsoPainelMapa` 10321 · `_carregarAvatarSvg` 10327 · `_avatarMarkerHtml` 10344 · `initMapa` 10354
`atualizarMarcadores` 10364 · `loadLeaflet` 10446 · `renderTecnicoApp` 10467 · `meuAvatarBtnLabel` 10494
`abrirEscolhaAvatar` 10497 · `escolherMeuAvatar` 10514 · `secTec` 10521 · `afterTecnicoRender` 10534
`_temConsentimentoGPS` 10554 · `_gravarConsentimentoGPS` 10563 · `_distM` 10571 · `ultimoCheckinHojeTs` 10579
`meuLive` 10603 · `liveAtivo` 10604 · `liveRestanteMs` 10605 · `fmtDuracaoMs` 10606 · `toggleGPS` 10612
`toggleLive` 10613 · `_mostrarConsentimentoGPS` 10620 · `_confirmarConsentimentoGPS` 10633
`iniciarLive` 10640 · `pararLive` 10675 · `_ligarWatchLive` 10687 · `liveRegistrarPonto` 10696
`_pedirWakeLock` 10720 · `_soltarWakeLock` 10728 · `_ligarGuardaLive` 10734 · `retomarLiveSePreciso` 10745
`salvarPosicao` 10762 · `msgErroGPS` 10768 · `updateGPSLabel` 10776 · `liveBlocoHTML` 10784
`getExecTarefa` 10805 · `renderTarefas` 10808 · `renderTarefasGestor` 10813 · `openModalTarefa` 10843
`salvarTarefa` 10862 · `excluirTarefa` 10879 · `verTarefaDetalhe` 10886 · `renderTarefasTecnico` 10909
`abrirTarefa` 10935 · `voltarTarefa` 10936 · `rerenderTarefaExec` 10937 · `renderExecTarefa` 10939
`setupTarefaCam` 10981 · `tarefaRemoverFoto` 11021 · `tarefaSalvarNota` 11034 · `tarefaCheckin` 11042
`tarefaFinalizarCheckin` 11064 · `abrirMapaCoord` 11083 · `tarefaCheckinHoje` 11106 · `concluirTarefa` 11111
`_lembrarExecucao` 11132 · `_esquecerExecucao` 11136 · `_retomarExecucaoSePreciso` 11140
`abrirExecucao` 11152 · `renderExecucao` 11162 · `switchEquipTab` 11216 · `updEquip` 11237
`onEquipFoto` 11238 · `renderChecklistExec` 11264 · `toggleCheck` 11292 · `onCheckFoto` 11301
`execCheckin` 11316 · `finalizarCheckin` 11338 · `initSigCanvas` 11348 · `limparSig` 11360
`_pendenciasParaConcluir` 11366 · `verificarConcluir` 11390 · `execConcluir` 11405 · `saveExecOS` 11423
`voltarExec` 11424 · `renderManutTecnico` 11427 · `startNotifChecker` 11449 · `checkManutencoes` 11475
`notificarNavegador` 11493 · `enviarEmailManut` 11500 · `enviarSMSManut` 11501 · `agendarLonge` 11521
`cancelarLonge` 11530 · `_pubToken` 11534 · `pubURL` 11541 · `_thumbKey` 11542 · `_thumb` 11547
`pubPayloadOS` 11571 · `pubPayloadObra` 11601 · `publicarAcompanhamento` 11658 · `_precisaNovoToken` 11683
`gerarLinkOS` 11689 · `conferirLinkNoServidor` 11709 · `gerarLinkObra` 11727 · `abrirModalLink` 11737
`revogarLink` 11805 · `emitirEnderecoNovo` 11828 · `marcarLinkEnviado` 11851 · `copiarLinkPub` 11860
`agendarRepublicacao` 11880 · `republicarAtivos` 11885 · `_pubRotaToken` 11908 · `_mostrarLinkAntigo` 11916
`iniciarModoPublico` 11935 · `_pubOuvirToken` 11957 · `renderPublicoErro` 11999 · `_pubStatusLbl` 12003
`renderPublico` 12006 · `pubZoom` 12066 · `_lerMarcaRecarga` 12162 · `_marcarRecarga` 12177
`_campoComTextoNaoSalvo` 12194 · `_porQueNaoRecarregarAgora` 12210 · `_recarregarQuandoSeguro` 12260
`_motivoParaPessoa` 12310 · `_pedidoDaFaixa` 12328 · `_logFaixa` 12336 · `_recarregarPorFaltaDeNuvem` 12350
`_tentarDeNovoPelaFaixa` 12382 · `_acenderFaixaVersao` 12412 · `_desenharIconeVersao` 12433
`_medirAvisoVersao` 12448 · `_mostrarMotivoVersao` 12468 · `_devolverBotaoAtualizar` 12477
`_esperarResolve` 12493 · `_apressarAtualizacao` 12507 · `_avisarVersaoNova` 12543
`_avisarVersaoVelhaPorErro` 12556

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
`_compartilhando` 5781 · `_avalNota` 5835 · `VIEW_META` 5891 · `navbarContexto` 5936 · `_TLD_GOOGLE` 6031
`_ultimoMapaId` 6087 · `_histLocAbertos` 6649 · `_vrfFotoTarget` 6949 · `_fotoEmProcessamento` 6982
`_travaFotoTimer` 6983 · `FOTO_MAX_BYTES` 6987 · `vrfMapaInstance` 7387 · `_vrfMissaoAndarIdx` 7574
`financeiroPeriodo` 8316 · `_reconciliandoEquipe` 8469 · `CONVITE_VALIDADE_MS` 8651 · `_timerFecharModal` 8989
`TOUR_VERSAO` 9015 · `TOUR_GESTOR` 9017 · `TOUR_TECNICO` 9031 · `TOUR_VIEWS_GESTOR` 9048
`TOUR_VIEWS_TECNICO` 9097 · `_tourPassos` 9109 · `_tourIndice` 9110 · `_tourResizeHandler` 9111
`_tourContextoAtual` 9115 · `mapaPainelAberto` 10269 · `mapaPainelColapsado` 10270 · `_avatarSvgCache` 10326
`gpsWatchId` 10542 · `LIVE_DURACAO_MS` 10543 · `LIVE_INTERVALO_MS` 10544 · `LIVE_DIST_MIN_M` 10545
`LIVE_MAX_PONTOS` 10546 · `_liveUltimoReg` 10547 · `_liveWakeLock` 10548 · `_liveGuardTimer` 10549
`GPS_CONSENT_VERSAO` 10553 · `execTarefaId` 10804 · `TF_LABEL` 10806 · `execOS` 11124 · `EXEC_ABERTA` 11131
`sigCtx` 11347 · `PUB_LIMITE_BYTES` 11510 · `PUB_VALIDADE_MS` 11513 · `MAX_TIMEOUT_MS` 11520
`_thumbCache` 11531 · `_pubUltimo` 11532 · `_pubTimer` 11879 · `_pubRota` 12072 · `_TINHA_CONTROLADOR` 12120
`RECARGA_ESPERA_MS` 12121 · `RECARGA_CARENCIA_MS` 12122 · `RECARGA_TETO` 12123 · `RECARGA_MARCA` 12124
`PROCURA_MINIMA_MS` 12125 · `BOTAO_ATUALIZAR_TETO_MS` 12126 · `MOTIVO_PUBLICO` 12130 · `_timerRecarga` 12131
`_timerBotaoAtualizar` 12132 · `_recargaManualPedida` 12133 · `_recargaPedida` 12134
`_ultimoMotivoAdiado` 12135 · `_timerFaixa` 12144 · `_ultimoMotivoFaixa` 12145 · `_ultimaProcura` 12146
`_versaoNovaDetectada` 12155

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
`osGridContainer` 6419 · `mapaBox` 6606 · `mapaPainelInfo` 6607 · `mapaCardEquipe` 6609
`mapaCardHistorico` 6613 · `vrfTabs` 6792 · `vrfPainel` 6795 · `vrfRespNome` 6799 · `vrfObs` 6800
`vrfCameraInput` 6804 · `vrfNotaTxt` 7097 · `vrfNovaObraNome` 7292 · `vrfNovaObraEndereco` 7293
`vrfMapaBox` 7396 · `vrfNome` 7531 · `vrfEndereco` 7532 · `vrfMeta` 7533 · `vrfAndaresList` 7535
`vrfMissaoTabs` 7585 · `vrfMissaoAndarAtual` 7586 · `vrfMissaoSteps` 7587 · `diagStatus` 8029
`diagTamanhos` 8032 · `diagAparelho` 8034 · `diagLogBody` 8036 · `moduloNome` 8135 · `moduloDesc` 8136
`novaCategoriaPreco` 8270 · `notaPrestador` 8390 · `notaValor` 8391 · `notaObs` 8393 · `finPeriodo` 8441
`finHierarquiaCard` 8453 · `tNome` 8557 · `tUid` 8561 · `modCardSplit` 8566 · `tSplit` 8567
`modCardVrf` 8572 · `tVrf` 8573 · `conviteCodigoInput` 8757 · `curOverlay` 8984 · `tourBackdrop` 9329
`tourSpot` 9330 · `tourCard` 9331 · `oCliente` 9420 · `clientesList` 9421 · `oEndereco` 9422 · `oTipo` 9424
`oTecnico` 9427 · `oData` 9430 · `oHora` 9431 · `oSplits` 9433 · `oObs` 9434 · `notaGestor` 9559
`osValor` 9565 · `osValorStatus` 9566 · `mCliente` 9627 · `mEndereco` 9629 · `mData` 9631 · `mTecnico` 9632
`mTipo` 9635 · `mRecorrencia` 9636 · `mObs` 9638 · `meData` 9727 · `meTipo` 9734 · `meRecorrencia` 9737
`meEndereco` 9742 · `meObs` 9743 · `cNome` 9870 · `cEndereco` 9871 · `cContato` 9872 · `gpsLabel` 10486
`tfNome` 10849 · `tfDesc` 10850 · `tfTec` 10851 · `tfMax` 10852 · `tfNotas` 10854 · `tarefaNota` 10946
`btnTarefaCheckin` 10957 · `tarefaCamInput` 10970 · `coordMapaBox` 11087 · `equipPanelArea` 11184
`checklistArea` 11191 · `sigCanvas` 11198 · `pendConcluir` 11202 · `btnConcluir` 11203 · `pubLinkInput` 11779
`pubZoom` 12064 · `pubZoomImg` 12064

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
