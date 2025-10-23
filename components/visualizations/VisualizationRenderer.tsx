import React from 'react';
import type { Visualization } from '../../types';

// Import all new custom diagrams
import ModelCollapseDiagram from './custom/ModelCollapseDiagram';
import WorldModelRefinementDiagram from './custom/WorldModelRefinementDiagram';
import System1VsSystem2Diagram from './custom/System1VsSystem2Diagram';
import SpecializedTrainingDiagram from './custom/SpecializedTrainingDiagram';
import ReinforcementLearningFlawDiagram from './custom/ReinforcementLearningFlawDiagram';
import AttentionMechanismDiagram from './custom/AttentionMechanismDiagram';
import MemoryConsolidationDiagram from './custom/MemoryConsolidationDiagram';
import AgentInfraPillarsDiagram from './custom/AgentInfraPillarsDiagram';
import MixtureOfExpertsDiagram from './custom/MixtureOfExpertsDiagram';
import ReActCycleDiagram from './custom/ReActCycleDiagram';
import FunctionCallingFlowDiagram from './custom/FunctionCallingFlowDiagram';
import AgentAnatomyTrioDiagram from './custom/AgentAnatomyTrioDiagram';
import SoloVsTeamDiagram from './custom/SoloVsTeamDiagram';
import AgentOrchestrationPatternsDiagram from './custom/AgentOrchestrationPatternsDiagram';
import WorldSimulatorDiagram from './custom/WorldSimulatorDiagram';
import LoRAAdapterDiagram from './custom/LoRAAdapterDiagram';
import NodeWorkflowDiagram from './custom/NodeWorkflowDiagram';
import GhostVsAnimalDiagram from './custom/GhostVsAnimalDiagram';
import SummoningGhostsQuote from './custom/SummoningGhostsQuote';
import TechRevolutionsDiagram from './custom/TechRevolutionsDiagram';
import AIPMNewPillarsDiagram from './custom/AIPMNewPillarsDiagram';
import CaseStudyDiagram from './custom/CaseStudyDiagram';
import TakeawaysDiagram from './custom/TakeawaysDiagram';
import MemoryTypesDiagram from './custom/MemoryTypesDiagram';
import RAGFlowDiagram from './custom/RAGFlowDiagram';
import ReasoningTechniquesDiagram from './custom/ReasoningTechniquesDiagram';
import GPUvsASICDiagram from './custom/GPUvsASICDiagram';
import ParametersTokensFLOPSDiagram from './custom/ParametersTokensFLOPSDiagram';
import TrainingVsInferenceDiagram from './custom/TrainingVsInferenceDiagram';
import AlignmentParadigmsTable from './custom/AlignmentParadigmsTable';
import ModelScaleComparisonDiagram from './custom/ModelScaleComparisonDiagram';
import ReWOOvsReActDiagram from './custom/ReWOOvsReActDiagram';
import SelfReflectionCycleDiagram from './custom/SelfReflectionCycleDiagram';
import MultimodalModelsDiagram from './custom/MultimodalModelsDiagram';
import ModelDistillationDiagram from './custom/ModelDistillationDiagram';
import QuantizationDiagram from './custom/QuantizationDiagram';
import VerticalModelsDiagram from './custom/VerticalModelsDiagram';
import MultiAgentCollaborationDiagram from './MultiAgentCollaborationDiagram';
import NaiveRAGLimitationsDiagram from './custom/NaiveRAGLimitationsDiagram';
import AdvancedRAGPipelineDiagram from './custom/AdvancedRAGPipelineDiagram';
import AgentSystemArchitectureDiagram from './custom/AgentSystemArchitectureDiagram';
import MCPvsFunctionCallingDiagram from './custom/MCPvsFunctionCallingDiagram';
import ContextualEngineeringDiagram from './custom/ContextualEngineeringDiagram';
import IntelligenceDualityDiagram from './custom/IntelligenceDualityDiagram';
import SafeOutsourcingDiagram from './custom/SafeOutsourcingDiagram';
import HumanitiesCompassDiagram from './custom/HumanitiesCompassDiagram';
import WisdomPyramidDiagram from './custom/WisdomPyramidDiagram';


interface VisualizationRendererProps {
  componentName: Visualization['componentName'];
  alt: string;
}

const componentMap: { [key in Visualization['componentName']]: React.FC<any> } = {
    ModelCollapseDiagram,
    WorldModelRefinementDiagram,
    System1VsSystem2Diagram,
    SpecializedTrainingDiagram,
    ReinforcementLearningFlawDiagram,
    AttentionMechanismDiagram,
    MemoryConsolidationDiagram,
    AgentInfraPillarsDiagram,
    MixtureOfExpertsDiagram,
    ReActCycleDiagram,
    FunctionCallingFlowDiagram,
    AgentAnatomyTrioDiagram,
    SoloVsTeamDiagram,
    AgentOrchestrationPatternsDiagram,
    WorldSimulatorDiagram,
    LoRAAdapterDiagram,
    NodeWorkflowDiagram,
    GhostVsAnimalDiagram,
    SummoningGhostsQuote,
    TechRevolutionsDiagram,
    AIPMNewPillarsDiagram,
    CaseStudyDiagram,
    TakeawaysDiagram,
    MemoryTypesDiagram,
    RAGFlowDiagram,
    ReasoningTechniquesDiagram,
    GPUvsASICDiagram,
    ParametersTokensFLOPSDiagram,
    TrainingVsInferenceDiagram,
    AlignmentParadigmsTable,
    ModelScaleComparisonDiagram,
    ReWOOvsReActDiagram,
    SelfReflectionCycleDiagram,
    MultimodalModelsDiagram,
    ModelDistillationDiagram,
    QuantizationDiagram,
    VerticalModelsDiagram,
    MultiAgentWorkflowDiagram: MultiAgentCollaborationDiagram,
    NaiveRAGLimitationsDiagram,
    AdvancedRAGPipelineDiagram,
    AgentSystemArchitectureDiagram,
    MCPvsFunctionCallingDiagram,
    ContextualEngineeringDiagram,
    IntelligenceDualityDiagram,
    SafeOutsourcingDiagram,
    HumanitiesCompassDiagram,
    WisdomPyramidDiagram,
};

const VisualizationRenderer: React.FC<VisualizationRendererProps> = ({ componentName, alt }) => {
  const ComponentToRender = componentMap[componentName];

  if (!ComponentToRender) {
    return <p className="text-red-500">Error: Visualization '{componentName}' not found.</p>;
  }

  // The 'alt' is passed for accessibility, though the components are decorative.
  // A role and aria-label can provide more context for screen readers.
  return (
    <div role="img" aria-label={alt} className="w-full flex justify-center">
      <ComponentToRender />
    </div>
  );
};

export default VisualizationRenderer;