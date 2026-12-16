import React from 'react';
import type { WidgetName } from '../../data/types';
import { BayesLab } from './BayesLab';
import { BinomialExplorer } from './BinomialExplorer';
import { ChartGallery } from './ChartGallery';
import { ChiSquareCalculator } from './ChiSquareCalculator';
import { ContinuousPDFLab } from './ContinuousPDFLab';
import { DataEntryCalculator } from './DataEntryCalculator';
import { DiscreteRVBuilder } from './DiscreteRVBuilder';
import { ErrorsVisualizer } from './ErrorsVisualizer';
import { FrequencyTableBuilder } from './FrequencyTableBuilder';
import { HypothesisFlow } from './HypothesisFlow';
import { JointDistributionTable } from './JointDistributionTable';
import { NormalExplorer } from './NormalExplorer';
import { PoissonExplorer } from './PoissonExplorer';
import { ProbabilityTree } from './ProbabilityTree';
import { RegressionLab } from './RegressionLab';
import { SampleSpaceExplorer } from './SampleSpaceExplorer';
import { SamplingMethods } from './SamplingMethods';
import { ScatterCorrelationLab } from './ScatterCorrelationLab';
import { SkewnessLab } from './SkewnessLab';
import { SpearmanRankTable } from './SpearmanRankTable';
import { TTestCalculator } from './TTestCalculator';
import { VennDiagram } from './VennDiagram';
import { ZTestCalculator } from './ZTestCalculator';

export const WIDGET_REGISTRY: Record<
  WidgetName,
  React.ComponentType<Record<string, unknown>>
> = {
  DataEntryCalculator,
  FrequencyTableBuilder,
  SkewnessLab,
  ChartGallery,
  ScatterCorrelationLab,
  SpearmanRankTable,
  RegressionLab,
  SampleSpaceExplorer,
  VennDiagram,
  ProbabilityTree,
  BayesLab,
  DiscreteRVBuilder,
  ContinuousPDFLab,
  JointDistributionTable,
  BinomialExplorer,
  PoissonExplorer,
  NormalExplorer,
  HypothesisFlow,
  ErrorsVisualizer,
  ZTestCalculator,
  TTestCalculator,
  ChiSquareCalculator,
  SamplingMethods,
};

export interface WidgetRegistryProps {
  name: WidgetName;
  props?: Record<string, unknown>;
}

export const WidgetRegistry: React.FC<WidgetRegistryProps> = ({ name, props }) => {
  const Component = WIDGET_REGISTRY[name];
  if (!Component) {
    return (
      <div className="card">
        <p>Interactive widget "{name}" is not registered.</p>
      </div>
    );
  }
  return <Component {...(props ?? {})} />;
};

export default WidgetRegistry;
