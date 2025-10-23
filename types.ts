export interface Visualization {
  type: 'component';
  componentName: 
    | 'ModelCollapseDiagram'
    | 'WorldModelRefinementDiagram'
    | 'System1VsSystem2Diagram'
    | 'SpecializedTrainingDiagram'
    | 'ReinforcementLearningFlawDiagram'
    | 'AttentionMechanismDiagram'
    | 'MemoryConsolidationDiagram'
    | 'AgentInfraPillarsDiagram'
    | 'MixtureOfExpertsDiagram'
    | 'ReActCycleDiagram'
    | 'FunctionCallingFlowDiagram'
    | 'AgentAnatomyTrioDiagram'
    | 'SoloVsTeamDiagram'
    | 'AgentOrchestrationPatternsDiagram'
    | 'WorldSimulatorDiagram'
    | 'LoRAAdapterDiagram'
    | 'NodeWorkflowDiagram'
    | 'GhostVsAnimalDiagram'
    | 'SummoningGhostsQuote'
    | 'TechRevolutionsDiagram'
    | 'AIPMNewPillarsDiagram'
    | 'CaseStudyDiagram'
    | 'TakeawaysDiagram'
    | 'MemoryTypesDiagram'
    | 'RAGFlowDiagram'
    | 'ReasoningTechniquesDiagram'
    | 'GPUvsASICDiagram'
    | 'ParametersTokensFLOPSDiagram'
    | 'TrainingVsInferenceDiagram'
    | 'AlignmentParadigmsTable'
    | 'ModelScaleComparisonDiagram'
    | 'ReWOOvsReActDiagram' 
    | 'SelfReflectionCycleDiagram'
    | 'MultimodalModelsDiagram'
    | 'ModelDistillationDiagram'
    | 'QuantizationDiagram'
    | 'VerticalModelsDiagram'
    | 'MultiAgentWorkflowDiagram'
    | 'NaiveRAGLimitationsDiagram'
    | 'AdvancedRAGPipelineDiagram'
    | 'AgentSystemArchitectureDiagram'
    | 'MCPvsFunctionCallingDiagram'
    | 'ContextualEngineeringDiagram'
    | 'IntelligenceDualityDiagram'
    | 'SafeOutsourcingDiagram'
    | 'HumanitiesCompassDiagram'
    | 'WisdomPyramidDiagram';
  alt: string;
}

export interface Resource {
  title: string;
  url: string;
  type: 'video' | 'article';
}

export interface Day {
  day: number;
  title: string;
  sections: {
    title:string;
    content: string;
    icon: 'BookOpen' | 'Lightbulb' | 'Case';
    visualization?: Visualization | Visualization[]; // Can be a single viz or an array
  }[];
  resources?: Resource[];
  quiz?: Question[];
}

export interface Unit {
  unit: number;
  title: string;
  days: Day[];
}

export interface Course {
  units: Unit[];
}

export interface StoredPodcast {
  day: number;
  title: string;
  audioBase64: string;
}

export interface PodcastGenerationStatus {
  day: number;
  title: string;
  status: 'generating' | 'error';
  errorMessage?: string;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}