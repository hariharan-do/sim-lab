import programmingVocab from './programming-vocab';
import databaseTerms from './database-terms';
import internetJargon from './internet-jargon';
import busesInterfaces from './buses-interfaces';
import hapticGlove from './haptic-glove';
import cyberbullying from './cyberbullying';
import privacySettings from './privacy-settings';
import osProcess from './os-process';

import mccarthy from './mccarthy';
import minsky from './minsky';
import bengio from './bengio';
import hinton from './hinton';
import dwork from './dwork';
import languages from './languages';
import aiGrowth from './ai-growth';
import analyticalEngine from './analytical-engine';
import zuseZ3 from './zuse-z3';
import protocols from './protocols';
import theatre from './theatre';

import equifax from './equifax';
import wannacry from './wannacry';
import solarwinds from './solarwinds';
import cambridge from './cambridge';
import vwEmissions from './vw-emissions';
import computingProject from './computing-project';

import javaOverview from './java-overview';
import webDeveloper from './web-developer';
import dbIntro from './db-intro';
import dbApps from './db-apps';
import arraysLists from './arrays-lists';
import conditions from './conditions';
import motherboards from './motherboards';
import gantt from './gantt';
import boolean from './boolean';
import quantum from './quantum';

import vrHeadset from './vr-headset';
import physics from './physics';
import octalHex from './octal-hex';
import sorting from './sorting';
import neuralNets from './neural-nets';
import aiHealthcare from './ai-healthcare';
import aiDisease from './ai-disease';
import algorithmArtist from './algorithm-artist';
import arGlasses from './ar-glasses';

import webSafety from './web-safety';
import contentCreation from './content-creation';
import debugging from './debugging';

import SpreadsheetEssentialsGame from './spreadsheet-essentials/SpreadsheetEssentialsGame';

export const GAME_CONFIGS = {
  // MatchSort
  'programming-vocab': programmingVocab,
  'database-terms': databaseTerms,
  'internet-jargon': internetJargon,
  'buses-interfaces': busesInterfaces,
  'haptic-glove': hapticGlove,
  cyberbullying,
  'privacy-settings': privacySettings,
  'os-process': osProcess,
  // Timeline
  mccarthy,
  minsky,
  bengio,
  hinton,
  dwork,
  languages,
  'ai-growth': aiGrowth,
  'analytical-engine': analyticalEngine,
  'zuse-z3': zuseZ3,
  protocols,
  theatre,
  // TraceChain
  equifax,
  wannacry,
  solarwinds,
  cambridge,
  'vw-emissions': vwEmissions,
  'computing-project': computingProject,
  // BlockBuilder
  'java-overview': javaOverview,
  'web-developer': webDeveloper,
  'db-intro': dbIntro,
  'db-apps': dbApps,
  'arrays-lists': arraysLists,
  conditions,
  motherboards,
  gantt,
  boolean,
  quantum,
  // SliderSim
  'vr-headset': vrHeadset,
  physics,
  'octal-hex': octalHex,
  sorting,
  'neural-nets': neuralNets,
  'ai-healthcare': aiHealthcare,
  'ai-disease': aiDisease,
  'algorithm-artist': algorithmArtist,
  'ar-glasses': arGlasses,
  // SpotProblem
  'web-safety': webSafety,
  'content-creation': contentCreation,
  debugging,
};

export const CUSTOM_GAMES = {
  spreadsheet: SpreadsheetEssentialsGame,
};
