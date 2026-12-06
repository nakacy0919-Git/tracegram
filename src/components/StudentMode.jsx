"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useTrace } from '../hooks/useTrace';
import { READING_ARTICLES } from '../data/readingCatalog';
import { playCorrectChime, unlockTraceAudio } from '../lib/traceAudio';
import { useMultiplayer } from '../hooks/useMultiplayer';
import {getProblemLevel} from '../data/mockData';
import {makeBattleConfig,orderedBattleProblems} from '../lib/battleProtocol.mjs';

import TitleScreen from './student/TitleScreen';
import LobbyScreen from './student/LobbyScreen';
import MenuScreen from './student/MenuScreen';
import ResultScreen from './student/ResultScreen';
import GameScreen from './student/GameScreen';
import SummaryScreen from './student/SummaryScreen';
import HostTheater from './student/HostTheater';

export default function StudentMode({ categories, onTeacherOpen }) {
  const {
    gameState, availableCategories, activeMain, activeCategory, activeProblem, currentProblemIdx,
    score, combo, correctCount, firstTryCount, wrongAttempts, categoryStats, selectedIndices, feedbackState, mainContainerRef, lastBonus,
    selectedLevel, filteredProblems, setGameState,
    selectMainCategory, selectSubCategory, startGame, resumeGame, 
    backToMain, backToSub, backToLevelSelect,
    handlePointerDown, handlePointerMove, handlePointerUp, submitAnswer, clearTraceSelection, nextProblem, resetForRetry,
    addBonusScore, completeReading, pointEvent
  } = useTrace(categories);

  const {
    isMultiplayer, isHost, roomId, connectionStatus, errorMessage,
    playersData, myPeerId, battleConfig, battlePhase, isTheater, preparing, friend, chooseFriend,
    createRoom, joinRoom, syncMyScore, startBattle, exitMultiplayer
  } = useMultiplayer(config=>!!orderedBattleProblems(categories.find(c=>c.categoryId===config.categoryId),config,getProblemLevel));

  const [appScreen, setAppScreen] = useState('main'); 
  const [joinPin, setJoinPin] = useState('');
  const [battleSetup, setBattleSetup] = useState(null);
  const [activeRound,setActiveRound]=useState(null);
  const [joinLinkChecked,setJoinLinkChecked]=useState(false);

  const [gameMode, setGameMode] = useState('flow');

  // 🌟 長文データを管理するState
  const [activeSummary, setActiveSummary] = useState(null);

  // 🌟 【超重要】メニュー画面の状態をホイスティング（画面を切り替えても記憶しておくため）
  const [menuViewMode, setMenuViewMode] = useState('home'); 
  const [summaryStep, setSummaryStep] = useState('genres');
  const [selectedGenreId, setSelectedGenreId] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const processedBattleRef = useRef(null);
  const previewOpened = useRef(false);
  useEffect(() => {
    if (previewOpened.current) return;
    previewOpened.current = true;
    const preview = new URLSearchParams(window.location.search).get('home-preview');
    if (!['grammar','reading','logic'].includes(preview)) return;
    if (preview === 'grammar') {
      const course = categories.find(c => c.categoryId !== 'custom' && c.problems?.length);
      if (course) startGame('all', 1, course);
    } else {
      const sample = READING_ARTICLES[0]?.levels?.[0]?.data;
      if (sample) {
        setMenuViewMode(preview);
        setActiveSummary(sample);
        setAppScreen('summary');
      }
    }
  }, [categories, startGame]);

  useEffect(() => {
    if (feedbackState === 'correct'&&!isMultiplayer) playCorrectChime();
  }, [feedbackState,isMultiplayer]);

  useEffect(()=>{
    if(joinLinkChecked)return;setJoinLinkChecked(true);
    const pin=new URLSearchParams(window.location.search).get('room');
    if(/^\d{6}$/.test(pin||'')){setJoinPin(pin);setAppScreen('title')}
  },[joinLinkChecked]);
  useEffect(()=>{
    if(battleConfig&&processedBattleRef.current!==battleConfig.round){
      const course=categories.find(c=>c.categoryId===battleConfig.categoryId);
      if(!course)return;
      processedBattleRef.current=battleConfig.round;
      if(isHost&&isTheater){setActiveRound(null);setAppScreen('theater');return;}
      setGameMode('flow');
      if(startGame(battleConfig.level,battleConfig.problemIds.length,course,battleConfig)){setActiveRound(battleConfig.round);setAppScreen('game');}
    }
  },[battleConfig,categories,startGame,isHost,isTheater]);
  const liveStatus=gameState==='result'?'finished':feedbackState==='correct'?'correct':feedbackState==='wrong'?'wrong':selectedIndices.length>0?'tracing':pointEvent?.kind==='reading'?'reading':'answering';
  useEffect(()=>{
    if(isMultiplayer&&!(isHost&&isTheater)&&activeRound&&activeRound===battleConfig?.round&&['game','result'].includes(gameState)){
      syncMyScore(score,combo,correctCount,gameState==='result',firstTryCount,wrongAttempts,liveStatus,currentProblemIdx);
    }
  },[score,combo,correctCount,firstTryCount,wrongAttempts,gameState,isMultiplayer,isHost,isTheater,battleConfig,activeRound,syncMyScore,liveStatus,currentProblemIdx]);
  useEffect(()=>{
    if(connectionStatus==='error'&&appScreen!=='title'){setActiveRound(null);backToMain();setAppScreen('title')}
  },[connectionStatus,appScreen,backToMain]);
  useEffect(() => {
    if (appScreen === 'title' && connectionStatus === 'connected') {
      if(isHost){setMenuViewMode('grammar');backToMain();setAppScreen('main')}else setAppScreen('lobby');
    }
  }, [appScreen, connectionStatus, isHost]);

  const handleExitToTitle = () => {
    exitMultiplayer();setActiveRound(null);processedBattleRef.current=null;setBattleSetup(null);backToMain();
    setAppScreen('main');
    setMenuViewMode('home');
    setGameState('main_select');
  };

  if (appScreen === 'title') {
    return (
      <TitleScreen friend={friend} onChooseFriend={chooseFriend} 
         onSinglePlayer={handleExitToTitle}
        onCreateRoom={(mode) => {unlockTraceAudio();createRoom(mode)}}
        joinPin={joinPin}
        setJoinPin={setJoinPin}
        onJoinRoom={(pin) => {unlockTraceAudio();joinRoom(pin)}}
        connectionStatus={connectionStatus}
        errorMessage={errorMessage}
      />
    );
  }

  if (appScreen === 'lobby') {
    return (
      <LobbyScreen friend={friend} onChooseFriend={chooseFriend} isTheater={isTheater} 
        roomId={roomId}
        playersData={playersData}
        myPeerId={myPeerId}
        isHost={isHost}
        onExit={handleExitToTitle}
        preparing={preparing}
        errorMessage={errorMessage}
        battleSetup={battleSetup}
        onChooseLesson={()=>{backToMain();setMenuViewMode('grammar');setAppScreen('main')}}
        onStartBattle={()=>{
          if(!battleSetup||Object.values(playersData).length<2)return;
          const config=makeBattleConfig(battleSetup.subCategory,battleSetup.level,battleSetup.questionCount,getProblemLevel);
          unlockTraceAudio();startBattle(config);
        }}
      />
    );
  }

  if(appScreen==='theater'&&isHost&&isTheater&&battleConfig){
    const course=categories.find(c=>c.categoryId===battleConfig.categoryId);
    const problems=orderedBattleProblems(course,battleConfig,getProblemLevel)||[];
    return <HostTheater key={battleConfig.round} roomId={roomId} players={playersData} phase={battlePhase} problems={problems} title={course?.title||'Tracegram'} errorMessage={errorMessage} onLobby={()=>{backToMain();setAppScreen('lobby')}} onExit={handleExitToTitle}/>;
  }

  // 🌟 長文・要約トレース画面
  if (appScreen === 'summary') {
    return (
      <SummaryScreen 
        summaryData={activeSummary}
        initialMode={menuViewMode === 'logic' ? 'summary' : new URLSearchParams(window.location.search).get('home-preview') === 'reading' ? 'structure' : null} 
        // 🌟 戻るボタンを押した時、タイトルではなく「メニュー画面（一つ前の状態）」へ戻す
        onExit={() => setAppScreen('main')} 
      />
    );
  }

  // メニュー画面
  if (gameState === 'main_select' || gameState === 'sub_select' || gameState === 'level_select') {
    return (
      <MenuScreen
        gameMode={gameMode}
        setGameMode={setGameMode}
        onTeacherOpen={onTeacherOpen}
        setActiveSummary={setActiveSummary} 
        gameState={gameState}
        roomId={roomId}
        connectionStatus={connectionStatus}
        availableCategories={availableCategories}
        activeMain={activeMain}
        activeCategory={activeCategory}
        isMultiplayer={isMultiplayer}
        isHost={isHost}
        setAppScreen={setAppScreen}
        selectMainCategory={selectMainCategory}
        selectSubCategory={selectSubCategory}
        startGame={startGame}
        resumeGame={resumeGame}
        backToMain={backToMain}
        backToSub={backToSub}
        handleExitToTitle={handleExitToTitle}
        setBattleSetup={setBattleSetup}
        // 🌟 状態を子コンポーネントに渡す
        menuViewMode={menuViewMode}
        setMenuViewMode={setMenuViewMode}
        summaryStep={summaryStep}
        setSummaryStep={setSummaryStep}
        selectedGenreId={selectedGenreId}
        setSelectedGenreId={setSelectedGenreId}
        selectedArticle={selectedArticle}
        setSelectedArticle={setSelectedArticle}
      />
    );
  }

  if (gameState === 'result') {
    return (
      <ResultScreen
        battlePhase={battlePhase}
        onExitBattle={handleExitToTitle}
        isMultiplayer={isMultiplayer}
        playersData={playersData}
        myPeerId={myPeerId}
        score={score}
        activeCategory={activeCategory}
        selectedLevel={selectedLevel}
        correctCount={correctCount}
        firstTryCount={firstTryCount}
        wrongAttempts={wrongAttempts}
        categoryStats={categoryStats}
        totalCount={filteredProblems?.length || 0}
        filteredProblems={filteredProblems}
        onBackToLobby={() => {backToMain();setAppScreen('lobby')}}
        onBackToLevelSelect={() => {
          if (activeCategory?.categoryId === 'grammar_mix') { backToMain(); setMenuViewMode('mix'); }
          else backToLevelSelect();
        }}
        onBackToHome={() => { backToMain(); setMenuViewMode('home'); setAppScreen('main'); }}
      />
    );
  }

  return (
    <GameScreen
      gameMode={gameMode}
      addBonusScore={addBonusScore} 
      isMultiplayer={isMultiplayer}
      playersData={playersData}
      myPeerId={myPeerId}
      activeCategory={activeCategory}
      selectedLevel={selectedLevel}
      currentProblemIdx={currentProblemIdx}
      filteredProblems={filteredProblems}
      activeProblem={activeProblem}
      score={score}
      combo={combo}
      selectedIndices={selectedIndices}
      feedbackState={feedbackState}
      lastBonus={lastBonus}
      mainContainerRef={mainContainerRef}
      handlePointerDown={handlePointerDown}
      handlePointerMove={handlePointerMove}
      handlePointerUp={handlePointerUp}
      submitAnswer={submitAnswer}
      clearTraceSelection={clearTraceSelection}
      onExit={() => {
        if (isMultiplayer) {syncMyScore(score,combo,correctCount,true,firstTryCount,wrongAttempts,'finished',currentProblemIdx);backToMain();setAppScreen('lobby');}
        else if (activeCategory?.categoryId === 'grammar_mix') { backToMain(); setMenuViewMode('mix'); }
        else backToLevelSelect();
      }}
      onRetryTrace={resetForRetry}
      onReadingComplete={completeReading}
      pointEvent={pointEvent}
    />
  );
}