<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **12.562 linhas** e **800 KB** — ler o arquivo inteiro custa ~234 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

**Como usar:** ache o nome aqui, pegue a linha, e abra só o trecho (`sed -n '1200,1260p' index.html`). Nunca leia o arquivo inteiro para localizar algo.

**O que este mapa NÃO faz:** ele não diz o que o código faz. Decidir pelo mapa sem abrir a função é pior que deduzir a partir do código — é deduzir sem nem ter lido.

| | |
|---|---|
| Funções | 561 |
| Estado de topo (`const`/`let`) | 174 |
| Elementos com `id` | 163 |
| Classes CSS | 337 |
| Seções do arquivo | 23 |

## Seções, na ordem do arquivo

`LOGIN / SPLASH` 67 · `SPLASH DE ENTRADA + LOGO OFICIAL` 69 · `APP SHELL` 96 · `COMPONENTES` 155
`ÍCONES SVG (Feather-style, contorno)` 302 · `BARRA DE NAVEGAÇÃO — DESKTOP (rail vertical à esquerda)` 307
`DESKTOP LIMPO: esconde a rail lateral, sidebar única` 327 · `BARRA DE NAVEGAÇÃO — MOBILE (inferior fixa)` 360
`MODO MOBILE FORÇADO (toggle no desktop)` 383 · `BOAS-VINDAS + DASHBOARD CENTRAL` 426
`VRF — painel do gestor` 531 · `VRF — checklist do prestador` 598
`TUTORIAL GUIADO (coach-marks/spotlight) — Story 17` 936 · `VRF — estrutura de dados de obra` 4983
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 5528 · `DASHBOARD` 6248 · `ORDENS` 6389
`CLIENTES` 6444 · `MANUTENÇÕES` 6533 · `MAPA` 6564 · `SPLITS` 6615 · `VRF (placeholder pra integração)` 6643
`CONFIG` 7895

## Funções, agrupadas pela seção onde vivem

**TUTORIAL GUIADO (coach-marks/spotlight) — Story 17**

`ramoTemVRF` 1259 · `_idbAbrir` 1335 · `_idbTx` 1350 · `idbGravarFoto` 1364 · `idbLerFoto` 1367
`idbApagarFoto` 1370 · `idbTodasAsChaves` 1373 · `espacoDoAparelho` 1378 · `_ehReferenciaDeFoto` 1410
`_cachePor` 1420 · `_opsEmVooTotal` 1446 · `_opEmVooNome` 1447 · `_abrirOp` 1448 · `_fecharOp` 1449
`_emVoo` 1456 · `guardarFotoNoAparelho` 1475 · `fotoBytes` 1487 · `imgFoto` 1517 · `_pintarUma` 1528
`pintarFotos` 1563 · `ligarPintorDeFotos` 1568 · `_bytesDe` 1587 · `_nomeAmigavel` 1627 · `_nomeDoAndar` 1632
`_semNuvem` 1645 · `_vigiarConexao` 1655 · `_atualizarAlertaSync` 1662 · `_docDoAndar` 1756
`_ehDocDeFotos` 1757 · `_fotoOSDoc` 1771 · `_camposFotoOS` 1779 · `_separarFotosOS` 1792
`_resolverFotosOS` 1819 · `_valorFotoDe` 1869 · `_preservarFotosNoMerge` 1888 · `_reancorarConversoesOS` 1942
`migrarFotosParaOArmazem` 1961 · `migrarFotosObraETarefaParaOArmazem` 2011 · `_fotosJaEnviadas` 2065
`_esquecerEnvio` 2071 · `_marcarFotoEnviada` 2080 · `_idFotoPorConteudo` 2105 · `_idFotoObra` 2114
`_ehDocFotoObra` 2115 · `_ehFotoDeVerdade` 2118 · `_separarFotosAndar` 2121 · `_resolverFotosAndar` 2146
`_apagarAndarNaNuvem` 2215 · `_migracaoFotosPendente` 2243 · `_marcarMigracaoFotos` 2246
`_idFotoTarefa` 2269 · `_ehDocFotoTarefa` 2270 · `_chaveFotoTarefa` 2274 · `_readicionarFotoTarefa` 2293
`_separarFotosTarefa` 2310 · `_resolverFotosTarefa` 2340 · `_preservarFotosTarefaNoMerge` 2407
`_mesclarAndar` 2469 · `_saveTouch` 2495 · `_pendDe` 2505 · `_temPend` 2506 · `_arr` 2508 · `_obj` 2509
`_porId` 2510 · `_setLocalQuiet` 2513 · `_anotarPendentes` 2532 · `_detectarMudancasNaoVistas` 2565
`_marcarAlteracaoLocal` 2576 · `_ehErroDeCota` 2588 · `_fecharAvisoMemoria` 2601 · `_avisarMemoriaCheia` 2602
`_testInterceptor` 2673 · `_startPolling` 2689 · `fbInit` 2716 · `_resolverWorkspace` 2767
`_cacheWorkspace` 2808 · `_lerCacheWorkspace` 2811 · `_aplicarSessaoResolvida` 2819 · `_mostrarBoxLogin` 2864
`mostrarLogin` 2869 · `mostrarCadastroEmpresa` 2870 · `mostrarPrestadorBox` 2871
`mostrarRecuperarSenha` 2874 · `enviarRecuperacaoSenha` 2894 · `_mostrarSemAcesso` 2934
`_mostrarUidManual` 2945 · `_mostrarPendente` 2950 · `_tentarNovamenteAcesso` 2957 · `_sairSemAcesso` 2966
`_slugify` 2971 · `_gerarSufixoWs` 2981 · `_ramoCustomInvalido` 3002 · `_mensagemErroAuth` 3012
`cadastrarEmpresa` 3023 · `prestadorEntrar` 3117 · `_consumirConviteTecnico` 3164 · `fbPush` 3229
`_gravarMesclado` 3241 · `_nomeDoUid` 3301 · `_guardarPosicaoDeUid` 3328 · `_semVazios` 3334
`_meuCorpoPosicao` 3341 · `_supremaciaPorUid` 3366 · `_remontarPosicoes` 3384
`_agendarEnvioDaMinhaPosicao` 3433 · `_aplicarPosicaoDeUid` 3446 · `_limparEstadoDePosicao` 3455
`_registrarFalhaPosicao` 3470 · `_pushMinhaPosicao` 3497 · `_pullPosicoes` 3576
`_retentarLeituraPosicoes` 3597 · `_pushFotosPorAndar` 3607 · `_confirmarEnvioAndar` 3721
`_pushOSSemFotos` 3735 · `_pushTarefasSemFotos` 3808 · `_doPush` 3903 · `_doPushAgora` 3910
`_mergeLista` 3989 · `_mergeItens` 4004 · `_mergeLeafs` 4028 · `_confirmarEnvio` 4047 · `_mergeMapa` 4079
`_reancorarExecOS` 4097 · `_execucaoAberta` 4106 · `_aplicarNaMemoria` 4109 · `_ehChaveDeSync` 4153
`_aplicarShardFotos` 4159 · `_aplicarLegadoFotos` 4191 · `_limparPubVazados` 4216 · `_naFilaSync` 4240
`_aplicarOSComFotos` 4252 · `_aplicarListaOS` 4262 · `_aplicarTarefasComFotos` 4284 · `fbApply` 4306
`fbOnRemoteChange` 4392 · `fbStartListeners` 4462 · `_vigiarMembership` 4521 · `_remoteMs` 4536
`fbStopListeners` 4542 · `fbPullAll` 4545 · `fbSeedFromLocal` 4564 · `initSync` 4599 · `_semAutenticacao` 4628
`_voltarAoLogin` 4661 · `fbBoot` 4671 · `fbLog` 4684 · `renderDiagTamanhos` 4695 · `renderDiagAparelho` 4778
`renderDebugLogs` 4822 · `syncManual` 4835 · `saveTecnicos` 4899 · `nomesTecnicos` 4900 · `getTecnico` 4901
`avatarDoTecnico` 4913 · `setMeuAvatar` 4914 · `svgIco` 4972

**VRF — estrutura de dados de obra**

`saveVrfFasesConfig` 5007 · `_garantirVrfFasesConfig` 5008 · `vrfFasesAtuais` 5014
`vrfTotalEtapasAtuais` 5017 · `vrfObraAtual` 5036 · `vrfResolverObraAtual` 5042 · `_vrfPertenceObra` 5059
`_vrfPertenceObraAtual` 5060 · `_novoIdAndar` 5063 · `_novoIdObra` 5064 · `vrfObrasDoTecnico` 5085
`vrfObrasPermitidas` 5091 · `vrfTemAtividadeObras` 5098 · `vrfProgGeralObras` 5101
`_vrfResumoDashObras` 5106 · `registrarHistoricoLocalizacao` 5125 · `saveTarefas` 5140 · `saveLive` 5142
`saveVrfFotosMeta` 5144 · `vrfFotoPrestador` 5145 · `vrfMissaoAndar` 5161 · `vrfMissaoTotal` 5162
`vrfMissaoInclui` 5163 · `saveVrfObra` 5165 · `saveVrfProgresso` 5166 · `saveVrfFotos` 5167
`saveVrfNotas` 5168 · `vrfProgAndar` 5171 · `vrfProgObra` 5180 · `vrfProgGeral` 5190 · `vrfProgFase` 5191
`vrfCorProg` 5197 · `saveChecklistConfig` 5258 · `_fallbackChecklistRamo` 5268 · `ehManutencao` 5274
`checklistDoTipo` 5275 · `corrigirChecklistSeVazio` 5283 · `savePrecoConfig` 5332 · `_fallbackPrecoRamo` 5339
`_garantirPrecoConfig` 5346 · `_precoCfgExibicao` 5350 · `_normTipo` 5353 · `valorDoTipo` 5358
`_moduloDefaultParaRamo` 5376 · `saveModuloConfig` 5381 · `_fallbackModuloRamo` 5384
`_garantirModuloConfig` 5390 · `moduloSplitAtual` 5397 · `_aplicarModuloVocabulario` 5404 · `saveOS` 5434
`saveClientes` 5435 · `saveManut` 5436 · `saveSettings` 5437 · `saveSession` 5438 · `saveFinanceiroNotas` 5439
`fazerLogin` 5445 · `entrarApp` 5460

**HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento**

`renderTecnicoHome` 5529 · `injetarIcones` 5626 · `getNavItems` 5638 · `montarNavbar` 5679
`montarFloatMenu` 5694 · `floatMenuNav` 5705 · `toggleFloatMenu` 5711 · `_encerrarPorAcessoRemovido` 5725
`logout` 5745 · `compartilharApp` 5768 · `abrirAvaliarApp` 5822 · `_renderAvalNotas` 5842
`_setAvalNota` 5847 · `enviarFeedbackApp` 5852 · `nav` 5896 · `ajustarNavbarContexto` 5917
`openSidebar` 5926 · `closeSidebar` 5927 · `setView` 5930 · `toast` 5950 · `fmtDate` 5960 · `fmtMoeda` 5961
`_parseMoeda` 5967 · `escapeHtml` 5992 · `escJsAttr` 6002 · `_ehHostDeMapa` 6012 · `_podarFimDaUrl` 6034
`urlDeMapaNoTexto` 6047 · `abrirMapaDaOS` 6068 · `_btnMapaOS` 6095 · `hoje` 6099 · `openLightbox` 6103
`toggleChkFoto` 6115 · `closeLightbox` 6121 · `updateDate` 6122 · `statusReal` 6123 · `etapaAtual` 6124
`aplicarMenuTecnico` 6138 · `_renderViewConteudo` 6151 · `renderView` 6229 · `atualizarBadges` 6234

**DASHBOARD**

`vrfTemAtividade` 6251 · `_vrfResumoDash` 6257 · `renderBemVindoGestor` 6260 · `cardVRFdash` 6290
`renderDashboard` 6311 · `renderEquipeMini` 6364 · `renderManutMini` 6376

**ORDENS**

`renderOrdens` 6390 · `setFilter` 6402 · `renderOSGrid` 6404 · `osCardHTML` 6417

**CLIENTES**

`renderClientes` 6445

**MANUTENÇÕES**

`renderManutencoes` 6534 · `manutCardHTML` 6546

**MAPA**

`renderMapa` 6565 · `renderHistoricoLocalizacao` 6601

**SPLITS**

`renderSplits` 6616

**VRF (placeholder pra integração)**

`renderVRF` 6644 · `vrfCheckinHoje` 6651 · `vrfCardCheckin` 6655 · `vrfFazerCheckin` 6675
`vrfSalvarCheckin` 6694 · `renderVRFtecnico` 6711 · `vrfMissaoProgresso` 6771 · `vrfSetTab` 6780
`vrfRenderMissaoPainel` 6789 · `vrfRenderAndarPainel` 6834 · `vrfToggleTec` 6887 · `vrfAtualizarTabs` 6899
`vrfAbrirCamera` 6913 · `_assinaturaComprimida` 6924 · `vrfComprimirImagem` 6952 · `vrfSetupCamera` 7013
`vrfAbrirNota` 7055 · `vrfSalvarNota` 7067 · `vrfVerFoto` 7078 · `vrfExcluirFoto` 7091
`vrfEnviarRelatorio` 7101 · `renderVRFgestor` 7110 · `renderVRFobras` 7196 · `renderVRFsemAcesso` 7224
`vrfNovaObraModal` 7228 · `vrfCriarObra` 7240 · `vrfSelecionarObra` 7262 · `renderVRFandares` 7273
`renderVRFrelatorios` 7307 · `renderVRFmapa` 7324 · `initVRFmapa` 7347 · `vrfCentralizarMapa` 7375
`renderVRFfotos` 7380 · `vrfVerFotoDetalhe` 7417 · `vrfMissaoResumo` 7439 · `vrfConfigObra` 7458
`vrfAddAndar` 7480 · `vrfRemoverAndar` 7484 · `vrfRenomearAndar` 7496 · `vrfSalvarObra` 7497
`vrfConfigMissao` 7511 · `vrfMissaoTab` 7531 · `vrfRenderMissaoSteps` 7536 · `vrfToggleMissao` 7555
`vrfSalvarMissao` 7569 · `vrfAbrirAndar` 7576 · `vrfToggleEtapa` 7621 · `carregarJsPDF` 7632
`exportarPDFos` 7650 · `gerarPDFos` 7660 · `vrfExportarPDF` 7771 · `gerarPDFandar` 7784

**CONFIG**

`renderConfig` 7896 · `toggleSet` 7972 · `setField` 7973 · `_templateRamoFallback` 7988
`_garantirChecklistConfig` 7996 · `_checklistCfgExibicao` 8000 · `renderChecklistConfig` 8003
`editarItemChecklist` 8022 · `removerItemChecklist` 8033 · `adicionarItemChecklist` 8042
`renderModuloConfig` 8063 · `salvarModuloConfig` 8071 · `renderVrfFasesConfig` 8096 · `editarEtapaVrf` 8118
`removerEtapaVrf` 8134 · `adicionarEtapaVrf` 8168 · `renderPrecoConfig` 8189 · `editarPrecoCategoria` 8206
`removerPrecoCategoria` 8217 · `adicionarPrecoCategoria` 8224 · `setFinanceiroPeriodo` 8249
`_dentroDoPeriodo` 8250 · `_rotuloPeriodo` 8261 · `financeiroResumo` 8265 · `renderFinanceiroHierarquia` 8282
`renderFinanceiroNotas` 8316 · `removerNotaFinanceira` 8337 · `adicionarNotaFinanceira` 8348
`renderFinanceiro` 8367 · `_reconciliarEquipe` 8402 · `renderEquipeConfig` 8447 · `openModalTecnico` 8482
`_vincularAcessoTecnico` 8541 · `_gerarCodigoConvite` 8562 · `_conviteExpirado` 8584
`gerarConviteTecnico` 8588 · `revogarConviteTecnico` 8634 · `_revogarConviteSeExistir` 8662
`_mostrarModalConvite` 8679 · `_copiarConviteCodigo` 8701 · `_atualizarNomeMembro` 8720
`_renomearTecnicoEmDados` 8741 · `salvarTecnico` 8759 · `removerTecnico` 8822 · `toggleModuloTec` 8865
`toggleObraTec` 8892 · `emptyState` 8909 · `diasAte` 8910 · `getTecnicoLoc` 8911 · `showModal` 8916
`closeModal` 8922 · `_temTourVisto` 9050 · `_gravarTourVisto` 9059 · `_temTourViewVisto` 9070
`_gravarTourViewVisto` 9076 · `_tourAlvoCandidatos` 9099 · `_tourElExiste` 9103
`_tourAdiarReposicaoAposAbrirSidebar` 9119 · `_tourAdiarReposicaoAposAbrirFloatMenu` 9136
`_tourElVisivel` 9156 · `_tourExisteProximoVisivel` 9187 · `_tourExisteAnteriorVisivel` 9191
`_tourIniciar` 9196 · `_tourIniciarView` 9207 · `_tourEntrarView` 9224 · `_tourAvancar` 9242
`_tourMostrarPasso` 9251 · `_tourReposicionar` 9298 · `_tourFechar` 9324 · `openModalOS` 9348 · `criarOS` 9374
`_selectTecnicoReatribuir` 9418 · `reatribuirOS` 9433 · `openDetalhe` 9444 · `salvarNota` 9535
`salvarValorOS` 9539 · `excluirOS` 9550 · `revisarOS` 9551 · `openModalManut` 9554 · `criarManut` 9579
`salvarManutEdicao` 9602 · `_reofereceAgenda` 9633 · `openModalManutEdit` 9652 · `excluirManut` 9689
`concluirManut` 9690 · `criarOSdeManut` 9701 · `agendarProximaManut` 9706 · `_clienteUniao` 9713
`_normNome` 9730 · `_clienteNomeEmUso` 9741 · `_clienteGrafias` 9757 · `_clienteNomeEmUsoAoCriar` 9779
`openModalCliente` 9796 · `_clienteContagem` 9814 · `_confirmarFusaoCliente` 9824 · `_avisarFalhaCliente` 9840
`_aplicarCliente` 9870 · `criarCliente` 9953 · `_clienteFixado` 10005 · `menuCliente` 10009
`selecionarVariosClientes` 10057 · `excluirCliente` 10068 · `fixarCliente` 10110
`openHistoricoCliente` 10151 · `abrirGoogleAgenda` 10180 · `_painelMapaConteudoHtml` 10204
`_renderPainelMapa` 10229 · `abrirPainelMapa` 10246 · `fecharPainelMapa` 10252
`toggleColapsoPainelMapa` 10253 · `_carregarAvatarSvg` 10259 · `_avatarMarkerHtml` 10276 · `initMapa` 10286
`atualizarMarcadores` 10296 · `loadLeaflet` 10378 · `renderTecnicoApp` 10399 · `meuAvatarBtnLabel` 10426
`abrirEscolhaAvatar` 10429 · `escolherMeuAvatar` 10446 · `secTec` 10453 · `afterTecnicoRender` 10466
`_temConsentimentoGPS` 10486 · `_gravarConsentimentoGPS` 10495 · `_distM` 10503 · `ultimoCheckinHojeTs` 10511
`meuLive` 10535 · `liveAtivo` 10536 · `liveRestanteMs` 10537 · `fmtDuracaoMs` 10538 · `toggleGPS` 10544
`toggleLive` 10545 · `_mostrarConsentimentoGPS` 10552 · `_confirmarConsentimentoGPS` 10565
`iniciarLive` 10572 · `pararLive` 10607 · `_ligarWatchLive` 10619 · `liveRegistrarPonto` 10628
`_pedirWakeLock` 10652 · `_soltarWakeLock` 10660 · `_ligarGuardaLive` 10666 · `retomarLiveSePreciso` 10677
`salvarPosicao` 10694 · `msgErroGPS` 10700 · `updateGPSLabel` 10708 · `liveBlocoHTML` 10716
`getExecTarefa` 10737 · `renderTarefas` 10740 · `renderTarefasGestor` 10745 · `openModalTarefa` 10775
`salvarTarefa` 10794 · `excluirTarefa` 10811 · `verTarefaDetalhe` 10818 · `renderTarefasTecnico` 10841
`abrirTarefa` 10867 · `voltarTarefa` 10868 · `rerenderTarefaExec` 10869 · `renderExecTarefa` 10871
`setupTarefaCam` 10913 · `tarefaRemoverFoto` 10953 · `tarefaSalvarNota` 10966 · `tarefaCheckin` 10974
`tarefaFinalizarCheckin` 10996 · `abrirMapaCoord` 11015 · `tarefaCheckinHoje` 11038 · `concluirTarefa` 11043
`_lembrarExecucao` 11064 · `_esquecerExecucao` 11068 · `_retomarExecucaoSePreciso` 11072
`abrirExecucao` 11084 · `renderExecucao` 11094 · `switchEquipTab` 11148 · `updEquip` 11169
`onEquipFoto` 11170 · `renderChecklistExec` 11196 · `toggleCheck` 11224 · `onCheckFoto` 11233
`execCheckin` 11248 · `finalizarCheckin` 11270 · `initSigCanvas` 11280 · `limparSig` 11292
`_pendenciasParaConcluir` 11298 · `verificarConcluir` 11322 · `execConcluir` 11337 · `saveExecOS` 11355
`voltarExec` 11356 · `renderManutTecnico` 11359 · `startNotifChecker` 11381 · `checkManutencoes` 11407
`notificarNavegador` 11425 · `enviarEmailManut` 11432 · `enviarSMSManut` 11433 · `agendarLonge` 11453
`cancelarLonge` 11462 · `_pubToken` 11466 · `pubURL` 11473 · `_thumbKey` 11474 · `_thumb` 11479
`pubPayloadOS` 11503 · `pubPayloadObra` 11533 · `publicarAcompanhamento` 11590 · `_precisaNovoToken` 11615
`gerarLinkOS` 11621 · `conferirLinkNoServidor` 11641 · `gerarLinkObra` 11659 · `abrirModalLink` 11669
`revogarLink` 11737 · `emitirEnderecoNovo` 11760 · `marcarLinkEnviado` 11783 · `copiarLinkPub` 11792
`agendarRepublicacao` 11812 · `republicarAtivos` 11817 · `_pubRotaToken` 11840 · `_mostrarLinkAntigo` 11848
`iniciarModoPublico` 11867 · `_pubOuvirToken` 11889 · `renderPublicoErro` 11931 · `_pubStatusLbl` 11935
`renderPublico` 11938 · `pubZoom` 11998 · `_lerMarcaRecarga` 12094 · `_marcarRecarga` 12109
`_campoComTextoNaoSalvo` 12126 · `_porQueNaoRecarregarAgora` 12142 · `_recarregarQuandoSeguro` 12192
`_motivoParaPessoa` 12242 · `_pedidoDaFaixa` 12260 · `_logFaixa` 12268 · `_recarregarPorFaltaDeNuvem` 12282
`_tentarDeNovoPelaFaixa` 12314 · `_acenderFaixaVersao` 12344 · `_desenharIconeVersao` 12365
`_medirAvisoVersao` 12380 · `_mostrarMotivoVersao` 12400 · `_devolverBotaoAtualizar` 12409
`_esperarResolve` 12425 · `_apressarAtualizacao` 12439 · `_avisarVersaoNova` 12475
`_avisarVersaoVelhaPorErro` 12488

## Estado de topo de arquivo

`firebaseConfig` 1232 · `fbApp` 1242 · `WORKSPACE` 1243 · `WORKSPACE_RAMO` 1244 · `WORKSPACE_NOME` 1245
`_signupInProgress` 1246 · `SYNC_KEYS` 1262 · `POSICAO_KEYS` 1308 · `KEYS_VIGIADAS` 1309 · `_quietWrite` 1312
`_bootDone` 1313 · `_lastPushKey` 1314 · `_snapshot` 1315 · `IDB_NOME` 1333 · `_idbConn` 1334
`FOTO_CACHE_MAX` 1418 · `_fotoCache` 1419 · `_opsEmVoo` 1445 · `_pintorLigado` 1527 · `DOC_LIMITE_BYTES` 1585
`DOC_ALERTA_BYTES` 1586 · `_falhasEnvio` 1591 · `_falhasLeitura` 1596 · `_chavesQuaseCheias` 1597
`_versaoNovaDisponivel` 1601 · `NOMES_DOC` 1604 · `_rondaNuvem` 1654 · `ITEM_LISTS` 1740 · `LEAF_MAPS` 1742
`CHAVE_FOTOS` 1752 · `FOTOS_PREFIXO` 1755 · `FOTO_OS_PREFIXO` 1770 · `MIGR_IDB_CHAVE` 1927
`MIGR_IDB_OT_CHAVE` 2010 · `FOTO_OBRA_PREFIXO` 2099 · `MIGR_FOTOS_CHAVE` 2242 · `FOTO_TAREFA_PREFIXO` 2268
`SEP` 2484 · `_pend` 2489 · `_localTouch` 2490 · `PUB_KEYS` 2583 · `_avisoMemoriaAberto` 2600
`_interceptorOk` 2672 · `_pollTimer` 2688 · `_enviandoRecuperacao` 2893 · `_tentandoNovamente` 2956
`RAMO_RESERVADOS` 3000 · `RAMO_CHAVES_PERIGOSAS` 3001 · `_prestadorEntrando` 3116 · `_consumindoConvite` 3158
`_pushTimers` 3215 · `APPEND_LISTS` 3217 · `MERGE_MAPS` 3225 · `IMMEDIATE_KEYS` 3227 · `_posicoesPorUid` 3296
`_nomesAmbiguosAvisados` 3300 · `_avisouPosicaoSemUid` 3491 · `_avisouSemPosicaoLocal` 3492
`_proximaTentativaLeitura` 3596 · `_filaSync` 4239 · `fbUnsubs` 4461 · `_avisouSessaoExpirada` 4657
`_fbLogs` 4683 · `tecnicos` 4898 · `AVATAR_IDS` 4911 · `avataresTecnicos` 4912 · `ICONS` 4926
`NAV_ITEMS` 4975 · `VRF_FASES` 4984 · `VRF_TOTAL_ETAPAS` 4996 · `vrfFasesConfig` 5006 · `vrfObras` 5027
`vrfObraAtualId` 5035 · `_mudouNaMigracaoTecVrfObras` 5074 · `vrfProgresso` 5114 · `vrfFotos` 5115
`vrfNotas` 5116 · `vrfRelatorios` 5117 · `vrfCheckins` 5118 · `localizacaoHistorico` 5124 · `tarefas` 5139
`liveTracks` 5141 · `vrfFotosMeta` 5143 · `vrfFloorTab` 5149 · `CHECKLIST_BASE` 5201 · `CHECKLIST_MANUT` 5213
`CHECKLIST_PREDIAL_BASE` 5223 · `CHECKLIST_PREDIAL_MANUT` 5235 · `RAMO_TEMPLATES` 5247
`checklistConfig` 5257 · `PRECO_TEMPLATES` 5304 · `precoConfig` 5331 · `moduloConfig` 5380 · `ETAPAS` 5416
`ETAPA_LBL` 5417 · `session` 5420 · `osList` 5421 · `clientes` 5422 · `manutencoes` 5423 · `settings` 5424
`financeiroNotas` 5425 · `currentView` 5426 · `currentFilter` 5427 · `currentDetailId` 5428
`mapaInstance` 5429 · `mapaMarkers` 5430 · `mapaTrails` 5431 · `_encerrandoPorRemocao` 5724
`_compartilhando` 5767 · `_avalNota` 5821 · `VIEW_META` 5877 · `navbarContexto` 5916 · `_TLD_GOOGLE` 6011
`_ultimoMapaId` 6067 · `_vrfFotoTarget` 6912 · `_fotoEmProcessamento` 6945 · `_travaFotoTimer` 6946
`FOTO_MAX_BYTES` 6950 · `vrfMapaInstance` 7323 · `_vrfMissaoAndarIdx` 7510 · `financeiroPeriodo` 8248
`_reconciliandoEquipe` 8401 · `CONVITE_VALIDADE_MS` 8583 · `_timerFecharModal` 8921 · `TOUR_VERSAO` 8947
`TOUR_GESTOR` 8949 · `TOUR_TECNICO` 8963 · `TOUR_VIEWS_GESTOR` 8980 · `TOUR_VIEWS_TECNICO` 9029
`_tourPassos` 9041 · `_tourIndice` 9042 · `_tourResizeHandler` 9043 · `_tourContextoAtual` 9047
`mapaPainelAberto` 10201 · `mapaPainelColapsado` 10202 · `_avatarSvgCache` 10258 · `gpsWatchId` 10474
`LIVE_DURACAO_MS` 10475 · `LIVE_INTERVALO_MS` 10476 · `LIVE_DIST_MIN_M` 10477 · `LIVE_MAX_PONTOS` 10478
`_liveUltimoReg` 10479 · `_liveWakeLock` 10480 · `_liveGuardTimer` 10481 · `GPS_CONSENT_VERSAO` 10485
`execTarefaId` 10736 · `TF_LABEL` 10738 · `execOS` 11056 · `EXEC_ABERTA` 11063 · `sigCtx` 11279
`PUB_LIMITE_BYTES` 11442 · `PUB_VALIDADE_MS` 11445 · `MAX_TIMEOUT_MS` 11452 · `_thumbCache` 11463
`_pubUltimo` 11464 · `_pubTimer` 11811 · `_pubRota` 12004 · `_TINHA_CONTROLADOR` 12052
`RECARGA_ESPERA_MS` 12053 · `RECARGA_CARENCIA_MS` 12054 · `RECARGA_TETO` 12055 · `RECARGA_MARCA` 12056
`PROCURA_MINIMA_MS` 12057 · `BOTAO_ATUALIZAR_TETO_MS` 12058 · `MOTIVO_PUBLICO` 12062 · `_timerRecarga` 12063
`_timerBotaoAtualizar` 12064 · `_recargaManualPedida` 12065 · `_recargaPedida` 12066
`_ultimoMotivoAdiado` 12067 · `_timerFaixa` 12076 · `_ultimoMotivoFaixa` 12077 · `_ultimaProcura` 12078
`_versaoNovaDetectada` 12087

## Elementos com `id` (primeira ocorrência)

`splashScreen` 967 · `loginScreen` 969 · `loginBox` 972 · `loginTitle` 973 · `loginEmail` 976
`loginPass` 980 · `loginHint` 983 · `linkCriarContaTecnico` 986 · `recuperarBox` 1003 · `recInstrucao` 1006
`recFormulario` 1007 · `recEmail` 1008 · `btnRecuperar` 1009 · `recEnviado` 1014 · `recEmailEco` 1016
`cadastroBox` 1025 · `cadEmpresa` 1028 · `cadRamo` 1030 · `cadRamoOutroWrap` 1037 · `cadRamoOutro` 1037
`cadNome` 1038 · `cadEmail` 1039 · `cadSenha` 1040 · `prestadorBox` 1048 · `prestNome` 1052
`prestEmail` 1053 · `prestSenha` 1054 · `prestCodigo` 1055 · `semAcessoBox` 1060 · `conviteNome` 1064
`conviteCodigo` 1065 · `semAcessoUidWrap` 1071 · `semAcessoUid` 1071 · `pendenteBox` 1076 · `app` 1085
`backdrop` 1086 · `navbar` 1089 · `navbarBtns` 1096 · `fabNovo` 1104 · `floatMenuBackdrop` 1109
`floatMenuOptions` 1110 · `floatMenuBtn` 1111 · `sidebar` 1116 · `navico-splits` 1124 · `navLblSplit` 1124
`navico-vrf` 1127 · `navico-tarefas` 1130 · `navLblTarefas` 1130 · `navico-financeiro` 1133
`navico-config` 1138 · `userAvatar` 1150 · `userName` 1152 · `userRole` 1153 · `mainArea` 1162
`topTitle` 1167 · `topSub` 1168 · `topDate` 1172 · `syncBtn` 1173 · `viewToggle` 1176 · `tgDesktop` 1177
`tgMobile` 1178 · `syncAlerta` 1192 · `contentArea` 1194 · `toast` 1200 · `avisoVersao` 1214
`avisoVersaoIco` 1215 · `avisoVersaoMotivo` 1216 · `avisoVersaoBtn` 1217 · `lightbox` 1220
`lightboxImg` 1220 · `modalRoot` 1223 · `tourRoot` 1226 · `avalNotas` 5830 · `avalTexto` 5834
`osGridContainer` 6399 · `mapaBox` 6586 · `mapaPainelInfo` 6587 · `mapaCardEquipe` 6589
`mapaCardHistorico` 6593 · `vrfTabs` 6755 · `vrfPainel` 6758 · `vrfRespNome` 6762 · `vrfObs` 6763
`vrfCameraInput` 6767 · `vrfNotaTxt` 7060 · `vrfNovaObraNome` 7232 · `vrfNovaObraEndereco` 7233
`vrfMapaBox` 7332 · `vrfNome` 7467 · `vrfEndereco` 7468 · `vrfMeta` 7469 · `vrfAndaresList` 7471
`vrfMissaoTabs` 7521 · `vrfMissaoAndarAtual` 7522 · `vrfMissaoSteps` 7523 · `diagStatus` 7961
`diagTamanhos` 7964 · `diagAparelho` 7966 · `diagLogBody` 7968 · `moduloNome` 8067 · `moduloDesc` 8068
`novaCategoriaPreco` 8202 · `notaPrestador` 8322 · `notaValor` 8323 · `notaObs` 8325 · `finPeriodo` 8373
`finHierarquiaCard` 8385 · `tNome` 8489 · `tUid` 8493 · `modCardSplit` 8498 · `tSplit` 8499
`modCardVrf` 8504 · `tVrf` 8505 · `conviteCodigoInput` 8689 · `curOverlay` 8916 · `tourBackdrop` 9261
`tourSpot` 9262 · `tourCard` 9263 · `oCliente` 9352 · `clientesList` 9353 · `oEndereco` 9354 · `oTipo` 9356
`oTecnico` 9359 · `oData` 9362 · `oHora` 9363 · `oSplits` 9365 · `oObs` 9366 · `notaGestor` 9491
`osValor` 9497 · `osValorStatus` 9498 · `mCliente` 9559 · `mEndereco` 9561 · `mData` 9563 · `mTecnico` 9564
`mTipo` 9567 · `mRecorrencia` 9568 · `mObs` 9570 · `meData` 9659 · `meTipo` 9666 · `meRecorrencia` 9669
`meEndereco` 9674 · `meObs` 9675 · `cNome` 9802 · `cEndereco` 9803 · `cContato` 9804 · `gpsLabel` 10418
`tfNome` 10781 · `tfDesc` 10782 · `tfTec` 10783 · `tfMax` 10784 · `tfNotas` 10786 · `tarefaNota` 10878
`btnTarefaCheckin` 10889 · `tarefaCamInput` 10902 · `coordMapaBox` 11019 · `equipPanelArea` 11116
`checklistArea` 11123 · `sigCanvas` 11130 · `pendConcluir` 11134 · `btnConcluir` 11135 · `pubLinkInput` 11711
`pubZoom` 11996 · `pubZoomImg` 11996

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
`.tech-info` 240 · `.tech-nm` 241 · `.tech-st` 242 · `.tech-live` 243 · `.tech-off` 244 · `.fg` 247
`.frow` 252 · `.overlay` 255 · `.modal` 257 · `.modal-head` 259 · `.modal-body` 261 · `.modal-foot` 266
`.toast` 269 · `.lightbox` 276 · `.leaflet-container` 282 · `.vrf-placeholder` 285 · `.set-row` 291
`.set-info` 293 · `.switch` 295 · `.slider` 297 · `.ico` 303 · `.ico-sm` 304 · `.ico-lg` 305 · `.navbar` 308
`.navbar-logo` 309 · `.navbtn` 311 · `.navbtn-lbl` 316 · `.navbtn-badge` 317 · `.navbar-spacer` 318
`.navbtn-menu` 319 · `.float-menu-btn` 338 · `.float-menu-options` 344 · `.float-menu-opt` 346
`.fmo-lbl` 352 · `.float-menu-backdrop` 355 · `.fab` 358 · `.mod-grid` 403 · `.mod-card` 404 · `.chk-item` 417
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
`.diag-tam-kb` 724 · `.diag-barra` 725 · `.sync-alerta` 731 · `.sync-alerta-ico` 735 · `.sync-alerta-txt` 736
`.sync-alerta-acao` 737 · `.versao-nova` 763 · `.versao-nova-ico` 774 · `.versao-nova-txt` 775
`.versao-nova-motivo` 780 · `.versao-nova-btn` 785 · `.versao-nova-spin` 789 · `.tf-item` 823 · `.tf-top` 824
`.tf-nome` 825 · `.tf-status` 826 · `.tf-desc` 830 · `.tf-meta` 831 · `.tf-acts` 834 · `.tf-fotos-grid` 835
`.tf-foto` 836 · `.tf-foto-x` 838 · `.tf-checkin-hist` 839 · `.tf-checkin-dia` 840 · `.live-dot` 844
`.live-status` 845 · `.live-status-txt` 846 · `.live-hint` 849 · `.mk-live` 850 · `.avatar-marker` 855
`.avatar-marker-svg` 856 · `.avatar-marker-tag` 857 · `.avatar-andando` 860 · `.mapa-painel` 864
`.mapa-painel-head` 865 · `.mapa-painel-acoes` 866 · `.mapa-painel-btn` 867 · `.mapa-painel-body` 869
`.pub-link-box` 872 · `.foto-ausente` 880 · `.foto-mini` 881 · `.foto-mini-wrap` 882 · `.foto-mini-dica` 883
`.pub-token-fim` 885 · `.pub-top` 890 · `.pub-top-in` 891 · `.pub-marca` 892 · `.pub-marca-n` 893
`.pub-marca-s` 894 · `.pub-live` 895 · `.pub-wrap` 897 · `.pub-load` 898 · `.pub-erro` 899 · `.pub-card` 902
`.pub-sub` 904 · `.pub-pill` 905 · `.pub-info` 908 · `.pub-prog-l` 909 · `.pub-prog-bar` 911 · `.pub-fase` 913
`.pub-fase-h` 914 · `.pub-fase-bar` 917 · `.pub-et` 919 · `.pub-et-top` 922 · `.pub-et-mk` 923
`.pub-et-lbl` 926 · `.pub-et-nota` 927 · `.pub-et-img` 928 · `.pub-et-mais` 929 · `.pub-nota-corte` 930
`.pub-foot` 931 · `.pub-zoom` 932 · `.tour-backdrop` 937 · `.tour-spot` 938 · `.tour-card` 939
`.tour-dots` 942 · `.tour-dot` 943 · `.tour-foot` 945 · `.tour-foot-right` 946 · `.tour-skip` 947
`.tour-back` 949 · `.tour-next` 951 · `.btn-tour` 953
