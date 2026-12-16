<!-- GERADO POR ferramentas/gerar-mapa.js — NÃO EDITAR À MÃO. Regenere com: npm run mapa -->

# Mapa do `index.html`

`index.html` tem **10.597 linhas** e **647 KB** — ler o arquivo inteiro custa ~189 mil tokens. Este mapa custa uma fração disso e diz **onde** cada coisa está.

**Como usar:** ache o nome aqui, pegue a linha, e abra só o trecho (`sed -n '1200,1260p' index.html`). Nunca leia o arquivo inteiro para localizar algo.

**O que este mapa NÃO faz:** ele não diz o que o código faz. Decidir pelo mapa sem abrir a função é pior que deduzir a partir do código — é deduzir sem nem ter lido.

| | |
|---|---|
| Funções | 565 |
| Estado de topo (`const`/`let`) | 175 |
| Elementos com `id` | 163 |
| Classes CSS | 341 |
| Seções do arquivo | 31 |

## Seções, na ordem do arquivo

`LOGIN / SPLASH` 59 · `SPLASH DE ENTRADA + LOGO OFICIAL` 61 · `APP SHELL` 88 · `COMPONENTES` 144
`ÍCONES SVG (Feather-style, contorno)` 294 · `BARRA DE NAVEGAÇÃO — DESKTOP (rail vertical à esquerda)` 299
`DESKTOP LIMPO: esconde a rail lateral, sidebar única` 319 · `BARRA DE NAVEGAÇÃO — MOBILE (inferior fixa)` 352
`MODO MOBILE FORÇADO (toggle no desktop)` 375 · `BOAS-VINDAS + DASHBOARD CENTRAL` 417
`VRF — painel do gestor` 522 · `VRF — checklist do prestador` 589
`TUTORIAL GUIADO (coach-marks/spotlight) — Story 17` 884 · `MAPPO — Sincronização em nuvem (Firebase)` 1151
`VRF — estrutura de dados de obra` 4080
`HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento` 4498 · `RENDER DE VIEWS` 5034
`DASHBOARD` 5119 · `ORDENS` 5255 · `CLIENTES` 5310 · `MANUTENÇÕES` 5381 · `MAPA` 5412 · `SPLITS` 5472
`VRF (placeholder pra integração)` 5496 · `CONFIG` 6715 · `GESTÃO DE TÉCNICOS (Configurações)` 7148
`MODAIS` 7563 · `MAPA (Leaflet)` 8565 · `APP DO TÉCNICO (dentro do mesmo arquivo)` 8741
`TAREFAS ADICIONAIS (personalizadas)` 9058 · `NOTIFICAÇÕES DE MANUTENÇÃO` 9675

## Funções, agrupadas pela seção onde vivem

**MAPPO — Sincronização em nuvem (Firebase)**

`ramoTemVRF` 1169 · `_idbAbrir` 1195 · `_idbTx` 1210 · `idbGravarFoto` 1223 · `idbLerFoto` 1226
`idbApagarFoto` 1229 · `idbTodasAsChaves` 1232 · `espacoDoAparelho` 1236 · `_ehReferenciaDeFoto` 1253
`_cachePor` 1262 · `_opsEmVooTotal` 1270 · `_opEmVooNome` 1271 · `_abrirOp` 1272 · `_fecharOp` 1273
`_emVoo` 1278 · `guardarFotoNoAparelho` 1294 · `fotoBytes` 1305 · `imgFoto` 1329 · `_pintarUma` 1337
`pintarFotos` 1368 · `ligarPintorDeFotos` 1373 · `_bytesDe` 1392 · `_nomeAmigavel` 1420 · `_nomeDoAndar` 1425
`_semNuvem` 1436 · `_vigiarConexao` 1444 · `_atualizarAlertaSync` 1450 · `_docDoAndar` 1514
`_ehDocDeFotos` 1515 · `_fotoOSDoc` 1519 · `_camposFotoOS` 1524 · `_separarFotosOS` 1536
`_resolverFotosOS` 1559 · `_valorFotoDe` 1598 · `_preservarFotosNoMerge` 1609 · `_reancorarConversoesOS` 1639
`migrarFotosParaOArmazem` 1658 · `migrarFotosObraETarefaParaOArmazem` 1697 · `_fotosJaEnviadas` 1745
`_esquecerEnvio` 1749 · `_marcarFotoEnviada` 1758 · `_idFotoPorConteudo` 1771 · `_idFotoObra` 1780
`_ehDocFotoObra` 1781 · `_ehFotoDeVerdade` 1784 · `_separarFotosAndar` 1786 · `_resolverFotosAndar` 1805
`_apagarAndarNaNuvem` 1857 · `_migracaoFotosPendente` 1882 · `_marcarMigracaoFotos` 1885
`_idFotoTarefa` 1892 · `_ehDocFotoTarefa` 1893 · `_chaveFotoTarefa` 1897 · `_readicionarFotoTarefa` 1903
`_separarFotosTarefa` 1919 · `_resolverFotosTarefa` 1941 · `_preservarFotosTarefaNoMerge` 1988
`_mesclarAndar` 2034 · `_saveTouch` 2058 · `_pendDe` 2067 · `_temPend` 2068 · `_arr` 2070 · `_obj` 2071
`_porId` 2072 · `_setLocalQuiet` 2075 · `_anotarPendentes` 2091 · `_detectarMudancasNaoVistas` 2121
`_marcarAlteracaoLocal` 2132 · `_ehErroDeCota` 2142 · `_fecharAvisoMemoria` 2152 · `_avisarMemoriaCheia` 2153
`_testInterceptor` 2213 · `_startPolling` 2228 · `fbInit` 2248 · `_resolverWorkspace` 2286
`_cacheWorkspace` 2322 · `_lerCacheWorkspace` 2325 · `_aplicarSessaoResolvida` 2330 · `_mostrarBoxLogin` 2361
`mostrarLogin` 2366 · `mostrarCadastroEmpresa` 2367 · `mostrarPrestadorBox` 2368
`mostrarRecuperarSenha` 2370 · `enviarRecuperacaoSenha` 2387 · `_mostrarSemAcesso` 2426
`_mostrarUidManual` 2435 · `_mostrarPendente` 2439 · `_tentarNovamenteAcesso` 2446 · `_sairSemAcesso` 2455
`_slugify` 2460 · `_gerarSufixoWs` 2465 · `_ramoCustomInvalido` 2476 · `_mensagemErroAuth` 2486
`cadastrarEmpresa` 2496 · `prestadorEntrar` 2563 · `_consumirConviteTecnico` 2602 · `fbPush` 2661
`_gravarMesclado` 2670 · `_nomeDoUid` 2696 · `_guardarPosicaoDeUid` 2717 · `_semVazios` 2723
`_meuCorpoPosicao` 2730 · `_supremaciaPorUid` 2740 · `_remontarPosicoes` 2756
`_agendarEnvioDaMinhaPosicao` 2788 · `_aplicarPosicaoDeUid` 2801 · `_limparEstadoDePosicao` 2807
`_registrarFalhaPosicao` 2820 · `_pushMinhaPosicao` 2842 · `_pullPosicoes` 2906
`_retentarLeituraPosicoes` 2925 · `_pushFotosPorAndar` 2933 · `_confirmarEnvioAndar` 3033
`_pushOSSemFotos` 3046 · `_pushTarefasSemFotos` 3113 · `_doPush` 3192 · `_doPushAgora` 3196 · `_idAppend` 3264
`_mergeLista` 3267 · `_mergeItens` 3279 · `_mergeLeafs` 3302 · `_confirmarEnvio` 3319 · `_mergeMapa` 3350
`_reancorarExecOS` 3364 · `_execucaoAberta` 3372 · `_aplicarNaMemoria` 3375 · `_ehChaveDeSync` 3405
`_aplicarShardFotos` 3410 · `_aplicarLegadoFotos` 3437 · `_limparPubVazados` 3461 · `_naFilaSync` 3475
`_aplicarOSComFotos` 3484 · `_aplicarListaOS` 3493 · `_aplicarTarefasComFotos` 3513 · `fbApply` 3535
`fbOnRemoteChange` 3613 · `fbStartListeners` 3663 · `_vigiarMembership` 3710 · `_remoteMs` 3725
`fbStopListeners` 3731 · `fbPullAll` 3734 · `fbSeedFromLocal` 3751 · `initSync` 3779 · `_semAutenticacao` 3794
`_voltarAoLogin` 3826 · `fbBoot` 3836 · `fbLog` 3846 · `renderDiagTamanhos` 3854 · `renderDiagAparelho` 3910
`renderDebugLogs` 3949 · `syncManual` 3962 · `saveTecnicos` 4014 · `nomesTecnicos` 4015 · `getTecnico` 4016
`avatarDoTecnico` 4021 · `setMeuAvatar` 4022 · `svgIco` 4069

**VRF — estrutura de dados de obra**

`saveVrfFasesConfig` 4097 · `_garantirVrfFasesConfig` 4098 · `vrfFasesAtuais` 4102
`vrfTotalEtapasAtuais` 4104 · `vrfObraAtual` 4116 · `vrfResolverObraAtual` 4118 · `_vrfPertenceObra` 4130
`_vrfPertenceObraAtual` 4131 · `_novoIdAndar` 4133 · `_novoIdObra` 4134 · `vrfObrasDoTecnico` 4146
`vrfObrasPermitidas` 4151 · `vrfTemAtividadeObras` 4156 · `vrfProgGeralObras` 4159
`_vrfResumoDashObras` 4164 · `registrarHistoricoLocalizacao` 4180 · `saveTarefas` 4193 · `saveLive` 4195
`saveVrfFotosMeta` 4197 · `vrfFotoPrestador` 4198 · `vrfMissaoAndar` 4214 · `vrfMissaoTotal` 4215
`vrfMissaoInclui` 4216 · `saveVrfObra` 4218 · `saveVrfProgresso` 4219 · `saveVrfFotos` 4220
`saveVrfNotas` 4221 · `vrfProgAndar` 4224 · `vrfProgObra` 4231 · `vrfProgGeral` 4237 · `vrfProgFase` 4238
`vrfCorProg` 4244 · `saveChecklistConfig` 4296 · `_fallbackChecklistRamo` 4299 · `ehManutencao` 4305
`checklistDoTipo` 4306 · `corrigirChecklistSeVazio` 4313 · `savePrecoConfig` 4347 · `_fallbackPrecoRamo` 4350
`_garantirPrecoConfig` 4355 · `_precoCfgExibicao` 4359 · `_normTipo` 4362 · `valorDoTipo` 4364
`_moduloDefaultParaRamo` 4371 · `saveModuloConfig` 4376 · `_fallbackModuloRamo` 4378
`_garantirModuloConfig` 4382 · `moduloSplitAtual` 4386 · `_aplicarModuloVocabulario` 4390 · `saveOS` 4420
`saveClientes` 4421 · `saveManut` 4422 · `saveSettings` 4423 · `saveSession` 4424 · `saveFinanceiroNotas` 4425
`fazerLogin` 4428 · `entrarApp` 4443

**HOME DO TÉCNICO — boas-vindas ou resumo do que tem em andamento**

`renderTecnicoHome` 4499 · `injetarIcones` 4594 · `getNavItems` 4606 · `montarNavbar` 4644
`montarFloatMenu` 4659 · `floatMenuNav` 4670 · `toggleFloatMenu` 4676 · `_encerrarPorAcessoRemovido` 4689
`logout` 4709 · `compartilharApp` 4727 · `abrirAvaliarApp` 4772 · `_renderAvalNotas` 4792
`_setAvalNota` 4797 · `enviarFeedbackApp` 4802 · `nav` 4846 · `ajustarNavbarContexto` 4869
`openSidebar` 4878 · `closeSidebar` 4879 · `setView` 4882 · `toast` 4895 · `fmtDate` 4905 · `fmtMoeda` 4906
`_parseMoeda` 4908 · `escapeHtml` 4929 · `escJsAttr` 4933 · `_ehHostDeMapa` 4937 · `_podarFimDaUrl` 4949
`urlDeMapaNoTexto` 4961 · `abrirMapaDaOS` 4977 · `_btnMapaOS` 4997 · `hoje` 5001 · `openLightbox` 5003
`toggleChkFoto` 5015 · `closeLightbox` 5021 · `updateDate` 5022 · `statusReal` 5023 · `etapaAtual` 5024

**RENDER DE VIEWS**

`aplicarMenuTecnico` 5036 · `_renderViewConteudo` 5047 · `renderView` 5100 · `atualizarBadges` 5105

**DASHBOARD**

`vrfTemAtividade` 5121 · `_vrfResumoDash` 5125 · `renderBemVindoGestor` 5128 · `cardVRFdash` 5158
`renderDashboard` 5177 · `renderEquipeMini` 5230 · `renderManutMini` 5242

**ORDENS**

`renderOrdens` 5256 · `setFilter` 5268 · `renderOSGrid` 5270 · `osCardHTML` 5283

**CLIENTES**

`renderClientes` 5311

**MANUTENÇÕES**

`renderManutencoes` 5382 · `manutCardHTML` 5394

**MAPA**

`renderMapa` 5413 · `renderHistoricoLocalizacao` 5444 · `_histLocToggle` 5470

**SPLITS**

`renderSplits` 5473

**VRF (placeholder pra integração)**

`renderVRF` 5497 · `vrfCheckinHoje` 5504 · `vrfCardCheckin` 5508 · `vrfFazerCheckin` 5528
`vrfSalvarCheckin` 5546 · `renderVRFtecnico` 5563 · `vrfMissaoProgresso` 5623 · `vrfSetTab` 5632
`vrfRenderMissaoPainel` 5641 · `vrfRenderAndarPainel` 5686 · `vrfToggleTec` 5739 · `vrfAtualizarTabs` 5751
`vrfAbrirCamera` 5765 · `_assinaturaComprimida` 5772 · `vrfComprimirImagem` 5796 · `vrfSetupCamera` 5844
`vrfAbrirNota` 5879 · `vrfSalvarNota` 5891 · `vrfVerFoto` 5902 · `vrfExcluirFoto` 5915
`vrfRelatoriosAtivos` 5925 · `vrfRemoverRelatorio` 5926 · `vrfEnviarRelatorio` 5941 · `renderVRFgestor` 5952
`renderVRFobras` 6032 · `renderVRFsemAcesso` 6058 · `vrfNovaObraModal` 6062 · `vrfCriarObra` 6074
`vrfSelecionarObra` 6095 · `renderVRFandares` 6105 · `renderVRFrelatorios` 6139 · `renderVRFmapa` 6157
`initVRFmapa` 6179 · `vrfCentralizarMapa` 6207 · `renderVRFfotos` 6212 · `vrfVerFotoDetalhe` 6249
`vrfMissaoResumo` 6271 · `vrfConfigObra` 6290 · `vrfAddAndar` 6312 · `vrfRemoverAndar` 6316
`vrfRenomearAndar` 6328 · `vrfSalvarObra` 6329 · `vrfConfigMissao` 6342 · `vrfMissaoTab` 6362
`vrfRenderMissaoSteps` 6367 · `vrfToggleMissao` 6386 · `vrfSalvarMissao` 6400 · `vrfAbrirAndar` 6407
`vrfToggleEtapa` 6452 · `carregarJsPDF` 6463 · `exportarPDFos` 6475 · `gerarPDFos` 6485
`vrfExportarPDF` 6595 · `gerarPDFandar` 6607

**CONFIG**

`renderConfig` 6716 · `toggleSet` 6796 · `setField` 6797 · `_templateRamoFallback` 6801
`_garantirChecklistConfig` 6806 · `_checklistCfgExibicao` 6810 · `renderChecklistConfig` 6813
`editarItemChecklist` 6832 · `removerItemChecklist` 6843 · `adicionarItemChecklist` 6852
`renderModuloConfig` 6866 · `salvarModuloConfig` 6874 · `renderVrfFasesConfig` 6889 · `editarEtapaVrf` 6911
`removerEtapaVrf` 6925 · `adicionarEtapaVrf` 6947 · `renderPrecoConfig` 6963 · `editarPrecoCategoria` 6980
`removerPrecoCategoria` 6990 · `adicionarPrecoCategoria` 6997 · `setFinanceiroPeriodo` 7012
`_dentroDoPeriodo` 7013 · `_rotuloPeriodo` 7024 · `financeiroResumo` 7028 · `renderFinanceiroHierarquia` 7045
`renderFinanceiroNotas` 7076 · `removerNotaFinanceira` 7092 · `adicionarNotaFinanceira` 7103
`renderFinanceiro` 7122

**GESTÃO DE TÉCNICOS (Configurações)**

`_reconciliarEquipe` 7151 · `renderEquipeConfig` 7187 · `openModalTecnico` 7220
`_vincularAcessoTecnico` 7273 · `_gerarCodigoConvite` 7290 · `_conviteExpirado` 7302
`gerarConviteTecnico` 7306 · `revogarConviteTecnico` 7337 · `_revogarConviteSeExistir` 7354
`_mostrarModalConvite` 7370 · `_copiarConviteCodigo` 7392 · `_atualizarNomeMembro` 7408
`_renomearTecnicoEmDados` 7416 · `salvarTecnico` 7432 · `removerTecnico` 7486 · `toggleModuloTec` 7522
`toggleObraTec` 7542 · `emptyState` 7559 · `diasAte` 7560 · `getTecnicoLoc` 7561

**MODAIS**

`showModal` 7564 · `closeModal` 7567 · `_temTourVisto` 7670 · `_gravarTourVisto` 7679
`_temTourViewVisto` 7687 · `_gravarTourViewVisto` 7693 · `_tourAlvoCandidatos` 7703 · `_tourElExiste` 7707
`_tourAdiarReposicaoAposAbrirSidebar` 7719 · `_tourAdiarReposicaoAposAbrirFloatMenu` 7733
`_tourElVisivel` 7747 · `_tourExisteProximoVisivel` 7775 · `_tourExisteAnteriorVisivel` 7779
`_tourIniciar` 7784 · `_tourIniciarView` 7793 · `_tourEntrarView` 7802 · `_tourAvancar` 7815
`_tourMostrarPasso` 7824 · `_tourReposicionar` 7857 · `_tourFechar` 7883 · `openModalOS` 7903 · `criarOS` 7929
`_selectTecnicoReatribuir` 7962 · `reatribuirOS` 7975 · `openDetalhe` 7986 · `salvarNota` 8067
`salvarValorOS` 8069 · `excluirOS` 8079 · `revisarOS` 8080 · `openModalManut` 8083 · `criarManut` 8108
`salvarManutEdicao` 8129 · `_reofereceAgenda` 8156 · `openModalManutEdit` 8175 · `excluirManut` 8212
`concluirManut` 8213 · `criarOSdeManut` 8224 · `agendarProximaManut` 8229 · `_clienteUniao` 8232
`_normNome` 8243 · `_clienteNomeEmUso` 8247 · `_clienteGrafias` 8259 · `_clienteNomeEmUsoAoCriar` 8269
`openModalCliente` 8280 · `_clienteContagem` 8297 · `_confirmarFusaoCliente` 8302 · `_avisarFalhaCliente` 8315
`_aplicarCliente` 8326 · `criarCliente` 8398 · `_clienteFixado` 8437 · `menuCliente` 8441
`selecionarVariosClientes` 8468 · `excluirCliente` 8472 · `fixarCliente` 8500 · `openHistoricoCliente` 8530
`abrirGoogleAgenda` 8553

**MAPA (Leaflet)**

`_painelMapaConteudoHtml` 8571 · `_renderPainelMapa` 8594 · `abrirPainelMapa` 8611 · `fecharPainelMapa` 8617
`toggleColapsoPainelMapa` 8618 · `_carregarAvatarSvg` 8622 · `_avatarMarkerHtml` 8635 · `initMapa` 8645
`atualizarMarcadores` 8655 · `loadLeaflet` 8724

**APP DO TÉCNICO (dentro do mesmo arquivo)**

`renderTecnicoApp` 8742 · `meuAvatarBtnLabel` 8767 · `abrirEscolhaAvatar` 8770 · `escolherMeuAvatar` 8787
`secTec` 8794 · `afterTecnicoRender` 8807 · `_temConsentimentoGPS` 8822 · `_gravarConsentimentoGPS` 8831
`_distM` 8839 · `ultimoCheckinHojeTs` 8847 · `meuLive` 8865 · `liveAtivo` 8866 · `liveRestanteMs` 8867
`fmtDuracaoMs` 8868 · `toggleGPS` 8874 · `toggleLive` 8875 · `_mostrarConsentimentoGPS` 8882
`_confirmarConsentimentoGPS` 8895 · `iniciarLive` 8902 · `pararLive` 8937 · `_ligarWatchLive` 8949
`liveRegistrarPonto` 8958 · `_pedirWakeLock` 8981 · `_soltarWakeLock` 8989 · `_ligarGuardaLive` 8995
`retomarLiveSePreciso` 9006 · `salvarPosicao` 9019 · `msgErroGPS` 9025 · `updateGPSLabel` 9033
`liveBlocoHTML` 9041

**TAREFAS ADICIONAIS (personalizadas)**

`getExecTarefa` 9060 · `renderTarefas` 9063 · `renderTarefasGestor` 9068 · `openModalTarefa` 9098
`salvarTarefa` 9117 · `excluirTarefa` 9134 · `verTarefaDetalhe` 9141 · `renderTarefasTecnico` 9164
`abrirTarefa` 9190 · `voltarTarefa` 9191 · `rerenderTarefaExec` 9192 · `renderExecTarefa` 9194
`setupTarefaCam` 9236 · `tarefaRemoverFoto` 9270 · `tarefaSalvarNota` 9279 · `tarefaCheckin` 9287
`tarefaFinalizarCheckin` 9309 · `abrirMapaCoord` 9328 · `tarefaCheckinHoje` 9351 · `concluirTarefa` 9356
`_lembrarExecucao` 9372 · `_esquecerExecucao` 9376 · `_retomarExecucaoSePreciso` 9380 · `abrirExecucao` 9392
`renderExecucao` 9402 · `switchEquipTab` 9453 · `updEquip` 9474 · `onEquipFoto` 9475
`renderChecklistExec` 9497 · `toggleCheck` 9525 · `onCheckFoto` 9534 · `execCheckin` 9549
`finalizarCheckin` 9570 · `initSigCanvas` 9580 · `limparSig` 9592 · `_pendenciasParaConcluir` 9595
`verificarConcluir` 9619 · `execConcluir` 9634 · `saveExecOS` 9652 · `voltarExec` 9653
`renderManutTecnico` 9656

**NOTIFICAÇÕES DE MANUTENÇÃO**

`startNotifChecker` 9676 · `checkManutencoes` 9701 · `notificarNavegador` 9719 · `enviarEmailManut` 9726
`enviarSMSManut` 9727 · `agendarLonge` 9735 · `cancelarLonge` 9744 · `_pubToken` 9748 · `pubURL` 9755
`_thumbKey` 9756 · `_thumb` 9760 · `pubPayloadOS` 9784 · `pubPayloadObra` 9814 · `publicarAcompanhamento` 9863
`_precisaNovoToken` 9880 · `gerarLinkOS` 9886 · `conferirLinkNoServidor` 9899 · `gerarLinkObra` 9913
`abrirModalLink` 9923 · `revogarLink` 9979 · `emitirEnderecoNovo` 9999 · `marcarLinkEnviado` 10021
`copiarLinkPub` 10030 · `agendarRepublicacao` 10048 · `republicarAtivos` 10053 · `_pubRotaToken` 10068
`_mostrarLinkAntigo` 10076 · `iniciarModoPublico` 10090 · `_pubOuvirToken` 10107 · `renderPublicoErro` 10143
`_pubStatusLbl` 10147 · `renderPublico` 10150 · `pubZoom` 10210 · `_lerMarcaRecarga` 10261
`_marcarRecarga` 10273 · `_campoComTextoNaoSalvo` 10283 · `_porQueNaoRecarregarAgora` 10296
`_recarregarQuandoSeguro` 10318 · `_motivoParaPessoa` 10356 · `_pedidoDaFaixa` 10371 · `_logFaixa` 10376
`_recarregarPorFaltaDeNuvem` 10383 · `_tentarDeNovoPelaFaixa` 10406 · `_acenderFaixaVersao` 10430
`_desenharIconeVersao` 10444 · `_medirAvisoVersao` 10453 · `_mostrarMotivoVersao` 10470
`_devolverBotaoAtualizar` 10479 · `_esperarResolve` 10489 · `_apressarAtualizacao` 10498
`_avisarVersaoNova` 10530 · `_avisarVersaoVelhaPorErro` 10539

## Estado de topo de arquivo

`firebaseConfig` 1152 · `fbApp` 1162 · `WORKSPACE` 1163 · `WORKSPACE_RAMO` 1164 · `WORKSPACE_NOME` 1165
`_signupInProgress` 1166 · `SYNC_KEYS` 1172 · `POSICAO_KEYS` 1182 · `KEYS_VIGIADAS` 1183 · `_quietWrite` 1186
`_bootDone` 1187 · `_lastPushKey` 1188 · `_snapshot` 1189 · `IDB_NOME` 1193 · `_idbConn` 1194
`FOTO_CACHE_MAX` 1260 · `_fotoCache` 1261 · `_opsEmVoo` 1269 · `_pintorLigado` 1336 · `DOC_LIMITE_BYTES` 1390
`DOC_ALERTA_BYTES` 1391 · `_falhasEnvio` 1396 · `_falhasLeitura` 1398 · `_chavesQuaseCheias` 1399
`_versaoNovaDisponivel` 1401 · `NOMES_DOC` 1404 · `_rondaNuvem` 1443 · `ITEM_LISTS` 1506 · `LEAF_MAPS` 1508
`CHAVE_FOTOS` 1511 · `FOTOS_PREFIXO` 1513 · `FOTO_OS_PREFIXO` 1518 · `MIGR_IDB_CHAVE` 1637
`MIGR_IDB_OT_CHAVE` 1696 · `FOTO_OBRA_PREFIXO` 1769 · `MIGR_FOTOS_CHAVE` 1881 · `FOTO_TAREFA_PREFIXO` 1891
`SEP` 2049 · `_pend` 2052 · `_localTouch` 2053 · `PUB_KEYS` 2139 · `_avisoMemoriaAberto` 2151
`_interceptorOk` 2212 · `_pollTimer` 2227 · `_enviandoRecuperacao` 2386 · `_tentandoNovamente` 2445
`RAMO_RESERVADOS` 2474 · `RAMO_CHAVES_PERIGOSAS` 2475 · `_prestadorEntrando` 2562 · `_consumindoConvite` 2600
`_pushTimers` 2653 · `APPEND_LISTS` 2655 · `MERGE_MAPS` 2657 · `IMMEDIATE_KEYS` 2659 · `_posicoesPorUid` 2692
`_nomesAmbiguosAvisados` 2695 · `_avisouPosicaoSemUid` 2838 · `_avisouSemPosicaoLocal` 2839
`_proximaTentativaLeitura` 2924 · `_filaSync` 3474 · `fbUnsubs` 3662 · `_avisouSessaoExpirada` 3823
`_fbLogs` 3845 · `tecnicos` 4013 · `AVATAR_IDS` 4019 · `avataresTecnicos` 4020 · `ICONS` 4030
`NAV_ITEMS` 4072 · `VRF_FASES` 4081 · `VRF_TOTAL_ETAPAS` 4093 · `vrfFasesConfig` 4096 · `vrfObras` 4107
`vrfObraAtualId` 4115 · `_mudouNaMigracaoTecVrfObras` 4136 · `vrfProgresso` 4172 · `vrfFotos` 4173
`vrfNotas` 4174 · `vrfRelatorios` 4175 · `vrfCheckins` 4176 · `localizacaoHistorico` 4179 · `tarefas` 4192
`liveTracks` 4194 · `vrfFotosMeta` 4196 · `vrfFloorTab` 4202 · `CHECKLIST_BASE` 4247 · `CHECKLIST_MANUT` 4259
`CHECKLIST_PREDIAL_BASE` 4269 · `CHECKLIST_PREDIAL_MANUT` 4279 · `RAMO_TEMPLATES` 4289
`checklistConfig` 4295 · `PRECO_TEMPLATES` 4325 · `precoConfig` 4346 · `moduloConfig` 4375 · `ETAPAS` 4402
`ETAPA_LBL` 4403 · `session` 4406 · `osList` 4407 · `clientes` 4408 · `manutencoes` 4409 · `settings` 4410
`financeiroNotas` 4411 · `currentView` 4412 · `currentFilter` 4413 · `currentDetailId` 4414
`mapaInstance` 4415 · `mapaMarkers` 4416 · `mapaTrails` 4417 · `_encerrandoPorRemocao` 4688
`_compartilhando` 4726 · `_avalNota` 4771 · `VIEW_META` 4827 · `navbarContexto` 4868 · `_TLD_GOOGLE` 4936
`_ultimoMapaId` 4976 · `_histLocAbertos` 5469 · `_vrfFotoTarget` 5764 · `_fotoEmProcessamento` 5791
`_travaFotoTimer` 5792 · `FOTO_MAX_BYTES` 5794 · `vrfMapaInstance` 6156 · `_vrfMissaoAndarIdx` 6341
`financeiroPeriodo` 7011 · `_reconciliandoEquipe` 7150 · `CONVITE_VALIDADE_MS` 7301 · `_timerFecharModal` 7566
`TOUR_VERSAO` 7580 · `TOUR_GESTOR` 7582 · `TOUR_TECNICO` 7596 · `TOUR_VIEWS_GESTOR` 7605
`TOUR_VIEWS_TECNICO` 7651 · `_tourPassos` 7663 · `_tourIndice` 7664 · `_tourResizeHandler` 7665
`_tourContextoAtual` 7667 · `mapaPainelAberto` 8568 · `mapaPainelColapsado` 8569 · `_avatarSvgCache` 8621
`gpsWatchId` 8811 · `LIVE_DURACAO_MS` 8812 · `LIVE_INTERVALO_MS` 8813 · `LIVE_DIST_MIN_M` 8814
`LIVE_MAX_PONTOS` 8815 · `_liveUltimoReg` 8816 · `_liveWakeLock` 8817 · `_liveGuardTimer` 8818
`GPS_CONSENT_VERSAO` 8821 · `execTarefaId` 9059 · `TF_LABEL` 9061 · `execOS` 9369 · `EXEC_ABERTA` 9371
`sigCtx` 9579 · `PUB_LIMITE_BYTES` 9730 · `PUB_VALIDADE_MS` 9732 · `MAX_TIMEOUT_MS` 9734 · `_thumbCache` 9745
`_pubUltimo` 9746 · `_pubTimer` 10047 · `_pubRota` 10216 · `_TINHA_CONTROLADOR` 10239
`RECARGA_ESPERA_MS` 10240 · `RECARGA_CARENCIA_MS` 10241 · `RECARGA_TETO` 10242 · `RECARGA_MARCA` 10243
`PROCURA_MINIMA_MS` 10244 · `BOTAO_ATUALIZAR_TETO_MS` 10245 · `MOTIVO_PUBLICO` 10247 · `_timerRecarga` 10248
`_timerBotaoAtualizar` 10249 · `_recargaManualPedida` 10250 · `_recargaPedida` 10251
`_ultimoMotivoAdiado` 10252 · `_timerFaixa` 10254 · `_ultimoMotivoFaixa` 10255 · `_ultimaProcura` 10256
`_versaoNovaDetectada` 10258

## Elementos com `id` (primeira ocorrência)

`splashScreen` 913 · `loginScreen` 915 · `loginBox` 918 · `loginTitle` 919 · `loginEmail` 922
`loginPass` 926 · `loginHint` 929 · `linkCriarContaTecnico` 932 · `recuperarBox` 944 · `recInstrucao` 947
`recFormulario` 948 · `recEmail` 949 · `btnRecuperar` 950 · `recEnviado` 954 · `recEmailEco` 956
`cadastroBox` 965 · `cadEmpresa` 968 · `cadRamo` 970 · `cadRamoOutroWrap` 977 · `cadRamoOutro` 977
`cadNome` 978 · `cadEmail` 979 · `cadSenha` 980 · `prestadorBox` 986 · `prestNome` 990 · `prestEmail` 991
`prestSenha` 992 · `prestCodigo` 993 · `semAcessoBox` 998 · `conviteNome` 1002 · `conviteCodigo` 1003
`semAcessoUidWrap` 1009 · `semAcessoUid` 1009 · `pendenteBox` 1014 · `app` 1023 · `backdrop` 1024
`navbar` 1027 · `navbarBtns` 1034 · `fabNovo` 1042 · `floatMenuBackdrop` 1047 · `floatMenuOptions` 1048
`floatMenuBtn` 1049 · `sidebar` 1054 · `navico-splits` 1062 · `navLblSplit` 1062 · `navico-vrf` 1065
`navico-tarefas` 1068 · `navLblTarefas` 1068 · `navico-financeiro` 1071 · `navico-config` 1076
`userAvatar` 1088 · `userName` 1090 · `userRole` 1091 · `mainArea` 1100 · `topTitle` 1105 · `topSub` 1106
`topDate` 1110 · `syncBtn` 1111 · `viewToggle` 1114 · `tgDesktop` 1115 · `tgMobile` 1116 · `syncAlerta` 1125
`contentArea` 1127 · `toast` 1133 · `avisoVersao` 1136 · `avisoVersaoIco` 1137 · `avisoVersaoMotivo` 1138
`avisoVersaoBtn` 1139 · `lightbox` 1142 · `lightboxImg` 1142 · `modalRoot` 1145 · `tourRoot` 1148
`avalNotas` 4780 · `avalTexto` 4784 · `osGridContainer` 5265 · `mapaBox` 5430 · `mapaPainelInfo` 5431
`mapaCardEquipe` 5433 · `mapaCardHistorico` 5437 · `vrfTabs` 5607 · `vrfPainel` 5610 · `vrfRespNome` 5614
`vrfObs` 5615 · `vrfCameraInput` 5619 · `vrfNotaTxt` 5884 · `vrfNovaObraNome` 6066
`vrfNovaObraEndereco` 6067 · `vrfMapaBox` 6164 · `vrfNome` 6299 · `vrfEndereco` 6300 · `vrfMeta` 6301
`vrfAndaresList` 6303 · `vrfMissaoTabs` 6352 · `vrfMissaoAndarAtual` 6353 · `vrfMissaoSteps` 6354
`diagStatus` 6785 · `diagTamanhos` 6788 · `diagAparelho` 6790 · `diagLogBody` 6792 · `moduloNome` 6870
`moduloDesc` 6871 · `novaCategoriaPreco` 6976 · `notaPrestador` 7082 · `notaValor` 7083 · `notaObs` 7085
`finPeriodo` 7128 · `finHierarquiaCard` 7140 · `tNome` 7227 · `tUid` 7231 · `modCardSplit` 7236
`tSplit` 7237 · `modCardVrf` 7242 · `tVrf` 7243 · `conviteCodigoInput` 7380 · `curOverlay` 7564
`tourBackdrop` 7834 · `tourSpot` 7835 · `tourCard` 7836 · `oCliente` 7907 · `clientesList` 7908
`oEndereco` 7909 · `oTipo` 7911 · `oTecnico` 7914 · `oData` 7917 · `oHora` 7918 · `oSplits` 7920 · `oObs` 7921
`notaGestor` 8033 · `osValor` 8039 · `osValorStatus` 8040 · `mCliente` 8088 · `mEndereco` 8090 · `mData` 8092
`mTecnico` 8093 · `mTipo` 8096 · `mRecorrencia` 8097 · `mObs` 8099 · `meData` 8182 · `meTipo` 8189
`meRecorrencia` 8192 · `meEndereco` 8197 · `meObs` 8198 · `cNome` 8286 · `cEndereco` 8287 · `cContato` 8288
`gpsLabel` 8761 · `tfNome` 9104 · `tfDesc` 9105 · `tfTec` 9106 · `tfMax` 9107 · `tfNotas` 9109
`tarefaNota` 9201 · `btnTarefaCheckin` 9212 · `tarefaCamInput` 9225 · `coordMapaBox` 9332
`equipPanelArea` 9424 · `checklistArea` 9431 · `sigCanvas` 9438 · `pendConcluir` 9442 · `btnConcluir` 9443
`pubLinkInput` 9958 · `pubZoom` 10208 · `pubZoomImg` 10208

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
`.hist-eventos` 236 · `.hist-evento` 237 · `.tech-live` 238 · `.tech-off` 239 · `.fg` 242 · `.frow` 247
`.overlay` 250 · `.modal` 252 · `.modal-head` 254 · `.modal-body` 256 · `.modal-foot` 258 · `.toast` 261
`.lightbox` 268 · `.leaflet-container` 274 · `.vrf-placeholder` 277 · `.set-row` 283 · `.set-info` 285
`.switch` 287 · `.slider` 289 · `.ico` 295 · `.ico-sm` 296 · `.ico-lg` 297 · `.navbar` 300
`.navbar-logo` 301 · `.navbtn` 303 · `.navbtn-lbl` 308 · `.navbtn-badge` 309 · `.navbar-spacer` 310
`.navbtn-menu` 311 · `.float-menu-btn` 330 · `.float-menu-options` 336 · `.float-menu-opt` 338
`.fmo-lbl` 344 · `.float-menu-backdrop` 347 · `.fab` 350 · `.mod-grid` 394 · `.mod-card` 395 · `.chk-item` 408
`.chk-row` 410 · `.chk-cam` 411 · `.chk-arrow` 412 · `.chk-foto` 414 · `.bemvindo` 418 · `.bv-hero` 419
`.bv-title` 420 · `.bv-sub` 421 · `.bv-cards` 422 · `.bv-card` 423 · `.bv-card-ico` 425 · `.bv-card-name` 427
`.bv-card-desc` 428 · `.bv-card-go` 429 · `.bv-links` 432 · `.bv-link` 433 · `.vrf-dash-card` 437
`.vrf-dash-left` 439 · `.vrf-dash-tag` 440 · `.vrf-dash-nome` 442 · `.vrf-dash-meta` 443 · `.vrf-dash-pct` 444
`.vrf-dash-go` 445 · `.vrf-rel-resumo` 453 · `.vrf-rel-resumo-info` 455 · `.vrf-rel-resumo-go` 458
`.vrf-checkin-card` 462 · `.vrf-ci-ico` 464 · `.vrf-ci-info` 466 · `.vrf-checkin-item` 470
`.vrf-ci-badge` 472 · `.vrf-ci-item-info` 474 · `.vrf-missao-tabs` 479 · `.fbtn-badge` 482
`.vrf-missao-andar-atual` 483 · `.vrf-mis-grupo` 488 · `.vrf-mis-grupo-head` 489 · `.vrf-fotos-grid` 493
`.vrf-foto-card` 494 · `.vrf-foto-cap` 497 · `.vrf-foto-prest` 498 · `.vrf-foto-etapa` 500
`.vrf-foto-fase` 501 · `.vrf-foto-nota` 502 · `.vrf-andar-lista` 510 · `.vrf-andar-lista-card` 511
`.vrf-al-top` 513 · `.vrf-al-nome` 514 · `.vrf-al-pct` 515 · `.vrf-al-meta` 516 · `.vrf-al-abrir` 519
`.vrf-section-label` 523 · `.vrf-hero` 524 · `.vrf-hero-label` 526 · `.vrf-hero-pct` 527
`.vrf-hero-ring` 529 · `.vrf-hero-ring-in` 530 · `.vrf-hero-meta` 532 · `.vrf-floors` 535
`.vrf-floor-card` 536 · `.vrf-fc-head` 538 · `.vrf-fc-name` 539 · `.vrf-fc-pct` 540 · `.vrf-fc-meta` 541
`.vrf-bar` 545 · `.vrf-bar-fill` 546 · `.vrf-rel-item` 548 · `.vrf-rel-data` 550 · `.vrf-rel-info` 551
`.vrf-rel-pct` 553 · `.modal-wide` 556 · `.vrf-andar-prog` 557 · `.vrf-fase` 558 · `.vrf-fase-head` 559
`.vrf-fase-pct` 560 · `.vrf-fase-etapas` 561 · `.vrf-etapa` 562 · `.vrf-etapa-row` 564 · `.vrf-etapa-chk` 565
`.vrf-etapa-lbl` 567 · `.vrf-etapa-fotos` 568 · `.vrf-etapa-nota` 570 · `.vrf-etapa-gallery` 571
`.vrf-andar-row` 575 · `.vrf-andar-del` 577 · `.vrf-mfase` 581 · `.vrf-mfase-head` 582 · `.vrf-mstep` 583
`.vrf-mstep-chk` 586 · `.vrf-tec-bar` 590 · `.vrf-tec-bar-top` 591 · `.vrf-tec-pct` 592 · `.vrf-tabs` 594
`.vrf-tab` 596 · `.vrf-phase` 603 · `.vrf-ph` 604 · `.vrf-ph-num` 605 · `.vrf-ph-name` 606
`.vrf-ph-count` 607 · `.vrf-steps` 608 · `.vrf-step` 609 · `.vrf-step-box` 612 · `.vrf-step-ck` 613
`.vrf-step-body` 615 · `.vrf-step-txt` 616 · `.vrf-mdot` 617 · `.vrf-step-note` 618 · `.vrf-step-photos` 620
`.vrf-step-acts` 622 · `.vrf-act` 623 · `.vrf-act-badge` 626 · `.vrf-step-expand` 629 · `.vrf-step-prompt` 631
`.vrf-step-ebtns` 633 · `.vrf-ebtn` 634 · `.vrf-mis-card` 640 · `.vrf-mis-hdr` 641 · `.vrf-mis-title` 642
`.vrf-mis-badge` 644 · `.vrf-mis-desc` 645 · `.vrf-mis-stats` 646 · `.vrf-mis-steps` 647 · `.vrf-mis-step` 648
`.vrf-mis-chk` 650 · `.vrf-mis-txt` 652 · `.vrf-mis-fase` 653 · `.vrf-envio` 656 · `.btn-block` 657
`.statusbar-fill` 664 · `.backdrop` 665 · `.sync-btn` 685 · `.diag-status` 693 · `.diag-log` 694
`.diag-row` 695 · `.diag-dot` 697 · `.diag-hora` 703 · `.diag-msg` 704 · `.diag-empty` 705 · `.pend-box` 707
`.pend-titulo` 708 · `.pend-lista` 709 · `.pend-resto` 710 · `.diag-tam` 712 · `.diag-tam-nome` 714
`.diag-tam-kb` 715 · `.diag-barra` 716 · `.sync-alerta` 721 · `.sync-alerta-ico` 725 · `.sync-alerta-txt` 726
`.sync-alerta-acao` 727 · `.versao-nova` 731 · `.versao-nova-ico` 738 · `.versao-nova-txt` 739
`.versao-nova-motivo` 742 · `.versao-nova-btn` 745 · `.versao-nova-spin` 749 · `.tf-item` 777 · `.tf-top` 778
`.tf-nome` 779 · `.tf-status` 780 · `.tf-desc` 784 · `.tf-meta` 785 · `.tf-acts` 788 · `.tf-fotos-grid` 789
`.tf-foto` 790 · `.tf-foto-x` 792 · `.tf-checkin-hist` 793 · `.tf-checkin-dia` 794 · `.live-dot` 798
`.live-status` 799 · `.live-status-txt` 800 · `.live-hint` 803 · `.mk-live` 804 · `.avatar-marker` 809
`.avatar-marker-svg` 810 · `.avatar-marker-tag` 811 · `.avatar-andando` 814 · `.mapa-painel` 817
`.mapa-painel-head` 818 · `.mapa-painel-acoes` 819 · `.mapa-painel-btn` 820 · `.mapa-painel-body` 822
`.pub-link-box` 825 · `.foto-ausente` 828 · `.foto-mini` 829 · `.foto-mini-wrap` 830 · `.foto-mini-dica` 831
`.pub-token-fim` 833 · `.pub-top` 838 · `.pub-top-in` 839 · `.pub-marca` 840 · `.pub-marca-n` 841
`.pub-marca-s` 842 · `.pub-live` 843 · `.pub-wrap` 845 · `.pub-load` 846 · `.pub-erro` 847 · `.pub-card` 850
`.pub-sub` 852 · `.pub-pill` 853 · `.pub-info` 856 · `.pub-prog-l` 857 · `.pub-prog-bar` 859 · `.pub-fase` 861
`.pub-fase-h` 862 · `.pub-fase-bar` 865 · `.pub-et` 867 · `.pub-et-top` 870 · `.pub-et-mk` 871
`.pub-et-lbl` 874 · `.pub-et-nota` 875 · `.pub-et-img` 876 · `.pub-et-mais` 877 · `.pub-nota-corte` 878
`.pub-foot` 879 · `.pub-zoom` 880 · `.tour-backdrop` 885 · `.tour-spot` 886 · `.tour-card` 887
`.tour-dots` 890 · `.tour-dot` 891 · `.tour-foot` 893 · `.tour-foot-right` 894 · `.tour-skip` 895
`.tour-back` 897 · `.tour-next` 899 · `.btn-tour` 901
