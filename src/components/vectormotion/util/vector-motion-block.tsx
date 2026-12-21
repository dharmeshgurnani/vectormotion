"use client"
import React, { useState } from 'react';
import {
  BurnRateBlock,
  AccountsPayableCard,
  AgingReceivablesCard,
  AssetAllocationDriftCard,
  AuditLogCard,
  BudgetVsActualCard,
  CACCard,
  CapTableCard,
  CashFlowCard,
  ChurnRateCard,
  CommoditiesCard,
  ComplianceStatusCard,
  CreditScoreCard,
  DebtEquityCard,
  DividendCalendarCard,
  EbitdaCard,
  EsgScoreCard,
  ESOPVestingCard,
  ExpenseBreakdownCard,
  ForexCard,
  FraudAlertsCard,
  FXExposureCard,
  GrossProfitCard,
  IncomeAnalyticsCard,
  InterestCoverageCard,
  InventoryTurnoverCard,
  InvestmentCard,
  LoanCard,
  LTVCard,
  MRRCard,
  NetIncomeCard,
  NewsFeedCard,
  OperatingMarginCard,
  PayrollSummaryCard,
  PeerComparisonCard,
  PortfolioCard,
  QuickRatioCard,
  RevenueStreamsCard,
  RiskHeatmapCard,
  ROACard,
  ROECard,
  SavingsGoalCard,
  SecurityCard,
  StockWatchlistCard,
  SubscriptionsCard,
  TaxEstimationCard,
  TransactionsCard,
  TreasuryYieldCard,
  VendorPaymentsCard,
  WorkingCapitalCard,
} from "@/components/vectormotion/blocks/finance";
import { withCardDensity } from "@/components/vectormotion/blocks/with-card-density";
import { ActiveModelCard } from "@/components/vectormotion/blocks/ai-ml/active-model-card";
import { AlgorithmStatusCard } from "@/components/vectormotion/blocks/ai-ml/algorithm-status-card";
import { ApiVolumeCard } from "@/components/vectormotion/blocks/ai-ml/api-volume-card";
import { AuditTrailCard } from "@/components/vectormotion/blocks/ai-ml/audit-trail-card";
import { ConfusionMatrixCard } from "@/components/vectormotion/blocks/ai-ml/confusion-matrix-card";
import { DataDriftCard } from "@/components/vectormotion/blocks/ai-ml/data-drift-card";
import { DataQualityCard } from "@/components/vectormotion/blocks/ai-ml/data-quality-card";
import { DatasetVersionCard } from "@/components/vectormotion/blocks/ai-ml/dataset-version-card";
import { DeploymentStatusCard } from "@/components/vectormotion/blocks/ai-ml/deployment-status-card";
import { ErrorLogCard } from "@/components/vectormotion/blocks/ai-ml/error-log-card";
import { ExperimentTrackerCard } from "@/components/vectormotion/blocks/ai-ml/experiment-tracker-card";
import { FeatureImportanceCard } from "@/components/vectormotion/blocks/ai-ml/feature-importance-card";
import { GroundTruthCard } from "@/components/vectormotion/blocks/ai-ml/ground-truth-card";
import { HardwareUtilCard } from "@/components/vectormotion/blocks/ai-ml/hardware-util-card";
import { HyperparameterCard } from "@/components/vectormotion/blocks/ai-ml/hyperparameter-card";
import { InferenceFeedCard } from "@/components/vectormotion/blocks/ai-ml/inference-feed-card";
import { InferenceLatencyCard } from "@/components/vectormotion/blocks/ai-ml/inference-latency-card";
import { ModelAccuracyCard } from "@/components/vectormotion/blocks/ai-ml/model-accuracy-card";
import { PredictionDistCard } from "@/components/vectormotion/blocks/ai-ml/prediction-dist-card";
import { RetrainingScheduleCard } from "@/components/vectormotion/blocks/ai-ml/retraining-schedule-card";
import { RetryCountCard } from "@/components/vectormotion/blocks/ai-ml/retry-count-card";
import { RocAucCard } from "@/components/vectormotion/blocks/ai-ml/roc-auc-card";
import { SensitivityCard } from "@/components/vectormotion/blocks/ai-ml/sensitivity-card";
import { TrainingProgressCard } from "@/components/vectormotion/blocks/ai-ml/training-progress-card";
import { ValidationScoreCard } from "@/components/vectormotion/blocks/ai-ml/validation-score-card";
import { AdmissionsPipelineCard } from "@/components/vectormotion/blocks/education/admissions-pipeline-card";
import { AlumniDonationsCard } from "@/components/vectormotion/blocks/education/alumni-donations-card";
import { AnnouncementCard } from "@/components/vectormotion/blocks/education/announcement-card";
import { AtRiskStudentsCard } from "@/components/vectormotion/blocks/education/at-risk-students-card";
import { AttendanceTrackerCard } from "@/components/vectormotion/blocks/education/attendance-tracker-card";
import { BudgetUtilizationCard } from "@/components/vectormotion/blocks/education/budget-utilization-card";
import { CafeteriaStatsCard } from "@/components/vectormotion/blocks/education/cafeteria-stats-card";
import { ClassAverageCard } from "@/components/vectormotion/blocks/education/class-average-card";
import { ClassParticipationCard } from "@/components/vectormotion/blocks/education/class-participation-card";
import { ClassSuppliesCard } from "@/components/vectormotion/blocks/education/class-supplies-card";
import { CourseProgressCard } from "@/components/vectormotion/blocks/education/course-progress-card";
import { CurriculumProgressCard } from "@/components/vectormotion/blocks/education/curriculum-progress-card";
import { DisciplineRecordCard } from "@/components/vectormotion/blocks/education/discipline-record-card";
import { DormOccupancyCard } from "@/components/vectormotion/blocks/education/dorm-occupancy-card";
import { EnrollmentStatsCard } from "@/components/vectormotion/blocks/education/enrollment-stats-card";
import { ExamAnalysisCard } from "@/components/vectormotion/blocks/education/exam-analysis-card";
import { ExtraCurricularCard } from "@/components/vectormotion/blocks/education/extra-curricular-card";
import { FacilityStatusCard } from "@/components/vectormotion/blocks/education/facility-status-card";
import { GradeOverviewCard } from "@/components/vectormotion/blocks/education/grade-overview-card";
import { GradingQueueCard } from "@/components/vectormotion/blocks/education/grading-queue-card";
import { GraduationRateCard } from "@/components/vectormotion/blocks/education/graduation-rate-card";
import { HomeworkStatusCard } from "@/components/vectormotion/blocks/education/homework-status-card";
import { ItSystemStatusCard } from "@/components/vectormotion/blocks/education/it-system-status-card";
import { LessonCompletionCard } from "@/components/vectormotion/blocks/education/lesson-completion-card";
import { LessonPlanCard } from "@/components/vectormotion/blocks/education/lesson-plan-card";
import { LibraryDueDateCard } from "@/components/vectormotion/blocks/education/library-due-date-card";
import { LibraryStatsCard } from "@/components/vectormotion/blocks/education/library-stats-card";
import { OnlineClassStatusCard } from "@/components/vectormotion/blocks/education/online-class-status-card";
import { ParentCommCard } from "@/components/vectormotion/blocks/education/parent-comm-card";
import { ParentMeetingCard } from "@/components/vectormotion/blocks/education/parent-meeting-card";
import { PeerReviewCard } from "@/components/vectormotion/blocks/education/peer-review-card";
import { ProfessionalDevCard } from "@/components/vectormotion/blocks/education/professional-dev-card";
import { ProjectSubmissionCard } from "@/components/vectormotion/blocks/education/project-submission-card";
import { QuizResultCard } from "@/components/vectormotion/blocks/education/quiz-result-card";
import { AmbulanceStatusCard } from "@/components/vectormotion/blocks/medical/ambulance-status-card";
import { BedOccupancyCard } from "@/components/vectormotion/blocks/medical/bed-occupancy-card";
import { BedTurnoverCard } from "@/components/vectormotion/blocks/medical/bed-turnover-card";
import { BloodBankInventoryCard } from "@/components/vectormotion/blocks/medical/blood-bank-inventory-card";
import { ChronicCareCard } from "@/components/vectormotion/blocks/medical/chronic-care-card";
import { ClinicalTrialsCard } from "@/components/vectormotion/blocks/medical/clinical-trials-card";
import { CodingAccuracyCard } from "@/components/vectormotion/blocks/medical/coding-accuracy-card";
import { CostPerCaseCard } from "@/components/vectormotion/blocks/medical/cost-per-case-card";
import { DialysisCenterCard } from "@/components/vectormotion/blocks/medical/dialysis-center-card";
import { DietaryOrdersCard } from "@/components/vectormotion/blocks/medical/dietary-orders-card";
import { DischargePlanningCard } from "@/components/vectormotion/blocks/medical/discharge-planning-card";
import { EmergencyDeptCard } from "@/components/vectormotion/blocks/medical/emergency-dept-card";
import { EquipmentMaintenanceCard } from "@/components/vectormotion/blocks/medical/equipment-maintenance-card";
import { FallRiskCard } from "@/components/vectormotion/blocks/medical/fall-risk-card";
import { GeneticTestingCard } from "@/components/vectormotion/blocks/medical/genetic-testing-card";
import { ImagingStatusCard } from "@/components/vectormotion/blocks/medical/imaging-status-card";
import { InfectionControlCard } from "@/components/vectormotion/blocks/medical/infection-control-card";
import { InsuranceDenialsCard } from "@/components/vectormotion/blocks/medical/insurance-denials-card";
import { InsuranceVerificationCard } from "@/components/vectormotion/blocks/medical/insurance-verification-card";
import { LabResultsCard } from "@/components/vectormotion/blocks/medical/lab-results-card";
import { LengthOfStayCard } from "@/components/vectormotion/blocks/medical/length-of-stay-card";
import { MaternityWardCard } from "@/components/vectormotion/blocks/medical/maternity-ward-card";
import { MedicalAlertsCard } from "@/components/vectormotion/blocks/medical/medical-alerts-card";
import { MedicationErrorCard } from "@/components/vectormotion/blocks/medical/medication-error-card";
import { MedicationScheduleCard } from "@/components/vectormotion/blocks/medical/medication-schedule-card";
import { MentalHealthCard } from "@/components/vectormotion/blocks/medical/mental-health-card";
import { NoShowRateCard } from "@/components/vectormotion/blocks/medical/no-show-rate-card";
import { OncologyInfusionCard } from "@/components/vectormotion/blocks/medical/oncology-infusion-card";
import { OrganTransplantCard } from "@/components/vectormotion/blocks/medical/organ-transplant-card";
import { PainManagementCard } from "@/components/vectormotion/blocks/medical/pain-management-card";
import { PalliativeCareCard } from "@/components/vectormotion/blocks/medical/palliative-care-card";
import { PathologyTurnaroundCard } from "@/components/vectormotion/blocks/medical/pathology-turnaround-card";
import { PatientAdmissionsCard } from "@/components/vectormotion/blocks/medical/patient-admissions-card";
import { PatientSatisfactionCard } from "@/components/vectormotion/blocks/medical/patient-satisfaction-card";
import { PhysicalTherapyCard } from "@/components/vectormotion/blocks/medical/physical-therapy-card";
import { ProviderProductivityCard } from "@/components/vectormotion/blocks/medical/provider-productivity-card";
import { ReadmissionRateCard } from "@/components/vectormotion/blocks/medical/readmission-rate-card";
import { ReferralTrackerCard } from "@/components/vectormotion/blocks/medical/referral-tracker-card";
import { RemoteMonitoringCard } from "@/components/vectormotion/blocks/medical/remote-monitoring-card";
import { RevenueBillingCard } from "@/components/vectormotion/blocks/medical/revenue-billing-card";
import { SepsisProtocolCard } from "@/components/vectormotion/blocks/medical/sepsis-protocol-card";
import { SocialWorkCard } from "@/components/vectormotion/blocks/medical/social-work-card";
import { StaffAvailabilityCard } from "@/components/vectormotion/blocks/medical/staff-availability-card";
import { SupplyChainCard } from "@/components/vectormotion/blocks/medical/supply-chain-card";
import { SurgicalOutcomeCard } from "@/components/vectormotion/blocks/medical/surgical-outcome-card";
import { TelemedicineQueueCard } from "@/components/vectormotion/blocks/medical/telemedicine-queue-card";
import { UpcomingAppointmentsCard } from "@/components/vectormotion/blocks/medical/upcoming-appointments-card";
import { VaccinationRateCard } from "@/components/vectormotion/blocks/medical/vaccination-rate-card";
import { VitalSignsCard } from "@/components/vectormotion/blocks/medical/vital-signs-card";
import { WaitlistCapacityCard } from "@/components/vectormotion/blocks/medical/waitlist-capacity-card";
import { DailySalesCard } from "@/components/vectormotion/blocks/e-commerce/daily-sales-card";
import { RevenueAnalyticsCard } from "@/components/vectormotion/blocks/e-commerce/revenue-analytics-card";
import { AverageOrderValueCard } from "@/components/vectormotion/blocks/e-commerce/average-order-value-card";
import { SalesFunnelCard } from "@/components/vectormotion/blocks/e-commerce/sales-funnel-card";
import { TopProductsCard } from "@/components/vectormotion/blocks/e-commerce/top-products-card";
import { RevenueForecastCard } from "@/components/vectormotion/blocks/e-commerce/revenue-forecast-card";
import { DiscountImpactCard } from "@/components/vectormotion/blocks/e-commerce/discount-impact-card";
import { SalesByRegionCard } from "@/components/vectormotion/blocks/e-commerce/sales-by-region-card";
import { PaymentMethodsCard } from "@/components/vectormotion/blocks/e-commerce/payment-methods-card";
import { RefundRateCard } from "@/components/vectormotion/blocks/e-commerce/refund-rate-card";
import { StockLevelsCard } from "@/components/vectormotion/blocks/e-commerce/stock-levels-card";
import { LowStockAlertsCard } from "@/components/vectormotion/blocks/e-commerce/low-stock-alerts-card";
import { ProductPerformanceCard } from "@/components/vectormotion/blocks/e-commerce/product-performance-card";
import { InventoryTurnoverCard as EcommerceInventoryTurnoverCard } from "@/components/vectormotion/blocks/e-commerce/inventory-turnover-card";
import { SupplierStatusCard } from "@/components/vectormotion/blocks/e-commerce/supplier-status-card";
import { WarehouseCapacityCard } from "@/components/vectormotion/blocks/e-commerce/warehouse-capacity-card";
import { SkuAnalyticsCard } from "@/components/vectormotion/blocks/e-commerce/sku-analytics-card";
import { BackorderStatusCard } from "@/components/vectormotion/blocks/e-commerce/backorder-status-card";
import { ProductCategoriesCard } from "@/components/vectormotion/blocks/e-commerce/product-categories-card";
import { InventoryValueCard } from "@/components/vectormotion/blocks/e-commerce/inventory-value-card";
import { CustomerAcquisitionCard } from "@/components/vectormotion/blocks/e-commerce/customer-acquisition-card";
import { CustomerLifetimeValueCard } from "@/components/vectormotion/blocks/e-commerce/customer-lifetime-value-card";
import { ActiveUsersCard } from "@/components/vectormotion/blocks/e-commerce/active-users-card";
import { CustomerRetentionCard } from "@/components/vectormotion/blocks/e-commerce/customer-retention-card";
import { CartAbandonmentCard } from "@/components/vectormotion/blocks/e-commerce/cart-abandonment-card";
import { EmailCampaignCard } from "@/components/vectormotion/blocks/e-commerce/email-campaign-card";
import { SocialMediaTrafficCard } from "@/components/vectormotion/blocks/e-commerce/social-media-traffic-card";
import { CustomerSegmentsCard } from "@/components/vectormotion/blocks/e-commerce/customer-segments-card";
import { LoyaltyProgramCard } from "@/components/vectormotion/blocks/e-commerce/loyalty-program-card";
import { ReviewRatingsCard } from "@/components/vectormotion/blocks/e-commerce/review-ratings-card";
import { OrderProcessingCard } from "@/components/vectormotion/blocks/e-commerce/order-processing-card";
import { ShippingStatusCard } from "@/components/vectormotion/blocks/e-commerce/shipping-status-card";
import { FulfillmentSpeedCard } from "@/components/vectormotion/blocks/e-commerce/fulfillment-speed-card";
import { CarrierPerformanceCard } from "@/components/vectormotion/blocks/e-commerce/carrier-performance-card";
import { ReturnProcessingCard } from "@/components/vectormotion/blocks/e-commerce/return-processing-card";
import { OrderAccuracyCard } from "@/components/vectormotion/blocks/e-commerce/order-accuracy-card";
import { DeliveryTimeCard } from "@/components/vectormotion/blocks/e-commerce/delivery-time-card";
import { PackagingCostsCard } from "@/components/vectormotion/blocks/e-commerce/packaging-costs-card";
import { WarehouseProductivityCard } from "@/components/vectormotion/blocks/e-commerce/warehouse-productivity-card";
import { OrderVolumeCard } from "@/components/vectormotion/blocks/e-commerce/order-volume-card";
import { ConversionRateCard } from "@/components/vectormotion/blocks/e-commerce/conversion-rate-card";
import { TrafficSourcesCard } from "@/components/vectormotion/blocks/e-commerce/traffic-sources-card";
import { BounceRateCard } from "@/components/vectormotion/blocks/e-commerce/bounce-rate-card";
import { SessionDurationCard } from "@/components/vectormotion/blocks/e-commerce/session-duration-card";
import { ProductViewsCard } from "@/components/vectormotion/blocks/e-commerce/product-views-card";
import { SearchAnalyticsCard } from "@/components/vectormotion/blocks/e-commerce/search-analytics-card";
import { CheckoutAbandonmentCard } from "@/components/vectormotion/blocks/e-commerce/checkout-abandonment-card";
import { MobileVsDesktopCard } from "@/components/vectormotion/blocks/e-commerce/mobile-vs-desktop-card";
import { PeakHoursCard } from "@/components/vectormotion/blocks/e-commerce/peak-hours-card";
import { CustomerJourneyCard } from "@/components/vectormotion/blocks/e-commerce/customer-journey-card";
import dynamic from 'next/dynamic';

interface BlockComponents {
  [key: string]: React.ComponentType<any>;
}

interface BlocksDict {
  [group: string]: BlockComponents;
}

export const blocksdict: BlocksDict = {
  finance: {
    BurnRateBlock: BurnRateBlock,
    AccountsPayableCard: AccountsPayableCard,
    AgingReceivablesCard: AgingReceivablesCard,
    AssetAllocationDriftCard: AssetAllocationDriftCard,
    AuditLogCard: AuditLogCard,
    BudgetVsActualCard: BudgetVsActualCard,
    CACCard: CACCard,
    CapTableCard: CapTableCard,
    CashFlowCard: CashFlowCard,
    ChurnRateCard: ChurnRateCard,
    CommoditiesCard: CommoditiesCard,
    ComplianceStatusCard: ComplianceStatusCard,
    CreditScoreCard: CreditScoreCard,
    DebtEquityCard: DebtEquityCard,
    DividendCalendarCard: DividendCalendarCard,
    EBITDACard: EbitdaCard,
    ESGScoreCard: EsgScoreCard,
    ESOPVestingCard: ESOPVestingCard,
    ExpenseBreakdownCard: ExpenseBreakdownCard,
    ForexCard: ForexCard,
    FraudAlertsCard: FraudAlertsCard,
    FXExposureCard: FXExposureCard,
    GrossProfitCard: GrossProfitCard,
    IncomeAnalyticsCard: IncomeAnalyticsCard,
    InterestCoverageCard: InterestCoverageCard,
    InventoryTurnoverCard: InventoryTurnoverCard,
    InvestmentCard: InvestmentCard,
    LoanCard: LoanCard,
    LTVCard: LTVCard,
    MRRCard: MRRCard,
    NetIncomeCard: NetIncomeCard,
    NewsFeedCard: NewsFeedCard,
    OperatingMarginCard: OperatingMarginCard,
    PayrollSummaryCard: PayrollSummaryCard,
    PeerComparisonCard: PeerComparisonCard,
    PortfolioCard: PortfolioCard,
    QuickRatioCard: QuickRatioCard,
    RevenueStreamsCard: RevenueStreamsCard,
    RiskHeatmapCard: RiskHeatmapCard,
    ROACard: ROACard,
    ROECard: ROECard,
    SavingsGoalCard: SavingsGoalCard,
    SecurityCard: SecurityCard,
    StockWatchlistCard: StockWatchlistCard,
    SubscriptionsCard: SubscriptionsCard,
    TaxEstimationCard: TaxEstimationCard,
    TransactionsCard: TransactionsCard,
    TreasuryYieldCard: TreasuryYieldCard,
    VendorPaymentsCard: VendorPaymentsCard,
    WorkingCapitalCard: WorkingCapitalCard,
  },
  "ai-ml": {
    ActiveModelCard: ActiveModelCard,
    AlgorithmStatusCard: AlgorithmStatusCard,
    APIVolumeCard: ApiVolumeCard,
    AuditTrailCard: AuditTrailCard,
    ConfusionMatrixCard: ConfusionMatrixCard,
    DataDriftCard: DataDriftCard,
    DataQualityCard: DataQualityCard,
    DatasetVersionCard: DatasetVersionCard,
    DeploymentStatusCard: DeploymentStatusCard,
    ErrorLogCard: ErrorLogCard,
    ExperimentTrackerCard: ExperimentTrackerCard,
    FeatureImportanceCard: FeatureImportanceCard,
    GroundTruthCard: GroundTruthCard,
    HardwareUtilCard: HardwareUtilCard,
    HyperparameterCard: HyperparameterCard,
    InferenceFeedCard: InferenceFeedCard,
    InferenceLatencyCard: InferenceLatencyCard,
    ModelAccuracyCard: ModelAccuracyCard,
    PredictionDistCard: PredictionDistCard,
    RetrainingScheduleCard: RetrainingScheduleCard,
    RetryCountCard: RetryCountCard,
    ROCAUCCard: RocAucCard,
    SensitivityCard: SensitivityCard,
    TrainingProgressCard: TrainingProgressCard,
    ValidationScoreCard: ValidationScoreCard,
  },
  education: {
    AdmissionsPipelineCard: AdmissionsPipelineCard,
    AlumniDonationsCard: AlumniDonationsCard,
    AnnouncementCard: AnnouncementCard,
    AtRiskStudentsCard: AtRiskStudentsCard,
    AttendanceTrackerCard: AttendanceTrackerCard,
    BudgetUtilizationCard: BudgetUtilizationCard,
    CafeteriaStatsCard: CafeteriaStatsCard,
    ClassAverageCard: ClassAverageCard,
    ClassParticipationCard: ClassParticipationCard,
    ClassSuppliesCard: ClassSuppliesCard,
    CourseProgressCard: CourseProgressCard,
    CurriculumProgressCard: CurriculumProgressCard,
    DisciplineRecordCard: DisciplineRecordCard,
    DormOccupancyCard: DormOccupancyCard,
    EnrollmentStatsCard: EnrollmentStatsCard,
    ExamAnalysisCard: ExamAnalysisCard,
    ExtraCurricularCard: ExtraCurricularCard,
    FacilityStatusCard: FacilityStatusCard,
    GradeOverviewCard: GradeOverviewCard,
    GradingQueueCard: GradingQueueCard,
    GraduationRateCard: GraduationRateCard,
    HomeworkStatusCard: HomeworkStatusCard,
    ItSystemStatusCard: ItSystemStatusCard,
    LessonCompletionCard: LessonCompletionCard,
    LessonPlanCard: LessonPlanCard,
    LibraryDueDateCard: LibraryDueDateCard,
    LibraryStatsCard: LibraryStatsCard,
    OnlineClassStatusCard: OnlineClassStatusCard,
    ParentCommCard: ParentCommCard,
    ParentMeetingCard: ParentMeetingCard,
    PeerReviewCard: PeerReviewCard,
    ProfessionalDevCard: ProfessionalDevCard,
    ProjectSubmissionCard: ProjectSubmissionCard,
    QuizResultCard: QuizResultCard,
  },
  medical: {
    AmbulanceStatusCard: AmbulanceStatusCard,
    BedOccupancyCard: BedOccupancyCard,
    BedTurnoverCard: BedTurnoverCard,
    BloodBankInventoryCard: BloodBankInventoryCard,
    ChronicCareCard: ChronicCareCard,
    ClinicalTrialsCard: ClinicalTrialsCard,
    CodingAccuracyCard: CodingAccuracyCard,
    CostPerCaseCard: CostPerCaseCard,
    DialysisCenterCard: DialysisCenterCard,
    DietaryOrdersCard: DietaryOrdersCard,
    DischargePlanningCard: DischargePlanningCard,
    EmergencyDeptCard: EmergencyDeptCard,
    EquipmentMaintenanceCard: EquipmentMaintenanceCard,
    FallRiskCard: FallRiskCard,
    GeneticTestingCard: GeneticTestingCard,
    ImagingStatusCard: ImagingStatusCard,
    InfectionControlCard: InfectionControlCard,
    InsuranceDenialsCard: InsuranceDenialsCard,
    InsuranceVerificationCard: InsuranceVerificationCard,
    LabResultsCard: LabResultsCard,
    LengthOfStayCard: LengthOfStayCard,
    MaternityWardCard: MaternityWardCard,
    MedicalAlertsCard: MedicalAlertsCard,
    MedicationErrorCard: MedicationErrorCard,
    MedicationScheduleCard: MedicationScheduleCard,
    MentalHealthCard: MentalHealthCard,
    NoShowRateCard: NoShowRateCard,
    OncologyInfusionCard: OncologyInfusionCard,
    OrganTransplantCard: OrganTransplantCard,
    PainManagementCard: PainManagementCard,
    PalliativeCareCard: PalliativeCareCard,
    PathologyTurnaroundCard: PathologyTurnaroundCard,
    PatientAdmissionsCard: PatientAdmissionsCard,
    PatientSatisfactionCard: PatientSatisfactionCard,
    PhysicalTherapyCard: PhysicalTherapyCard,
    ProviderProductivityCard: ProviderProductivityCard,
    ReadmissionRateCard: ReadmissionRateCard,
    ReferralTrackerCard: ReferralTrackerCard,
    RemoteMonitoringCard: RemoteMonitoringCard,
    RevenueBillingCard: RevenueBillingCard,
    SepsisProtocolCard: SepsisProtocolCard,
    SocialWorkCard: SocialWorkCard,
    StaffAvailabilityCard: StaffAvailabilityCard,
    SupplyChainCard: SupplyChainCard,
    SurgicalOutcomeCard: SurgicalOutcomeCard,
    TelemedicineQueueCard: TelemedicineQueueCard,
    UpcomingAppointmentsCard: UpcomingAppointmentsCard,
    VaccinationRateCard: VaccinationRateCard,
    VitalSignsCard: VitalSignsCard,
    WaitlistCapacityCard: WaitlistCapacityCard,
  },
  "e-commerce": {
    DailySalesCard: DailySalesCard,
    RevenueAnalyticsCard: RevenueAnalyticsCard,
    AverageOrderValueCard: AverageOrderValueCard,
    SalesFunnelCard: SalesFunnelCard,
    TopProductsCard: TopProductsCard,
    RevenueForecastCard: RevenueForecastCard,
    DiscountImpactCard: DiscountImpactCard,
    SalesByRegionCard: SalesByRegionCard,
    PaymentMethodsCard: PaymentMethodsCard,
    RefundRateCard: RefundRateCard,
    StockLevelsCard: StockLevelsCard,
    LowStockAlertsCard: LowStockAlertsCard,
    ProductPerformanceCard: ProductPerformanceCard,
    EcommerceInventoryTurnoverCard: EcommerceInventoryTurnoverCard,
    SupplierStatusCard: SupplierStatusCard,
    WarehouseCapacityCard: WarehouseCapacityCard,
    SkuAnalyticsCard: SkuAnalyticsCard,
    BackorderStatusCard: BackorderStatusCard,
    ProductCategoriesCard: ProductCategoriesCard,
    InventoryValueCard: InventoryValueCard,
    CustomerAcquisitionCard: CustomerAcquisitionCard,
    CustomerLifetimeValueCard: CustomerLifetimeValueCard,
    ActiveUsersCard: ActiveUsersCard,
    CustomerRetentionCard: CustomerRetentionCard,
    CartAbandonmentCard: CartAbandonmentCard,
    EmailCampaignCard: EmailCampaignCard,
    SocialMediaTrafficCard: SocialMediaTrafficCard,
    CustomerSegmentsCard: CustomerSegmentsCard,
    LoyaltyProgramCard: LoyaltyProgramCard,
    ReviewRatingsCard: ReviewRatingsCard,
    OrderProcessingCard: OrderProcessingCard,
    ShippingStatusCard: ShippingStatusCard,
    FulfillmentSpeedCard: FulfillmentSpeedCard,
    CarrierPerformanceCard: CarrierPerformanceCard,
    ReturnProcessingCard: ReturnProcessingCard,
    OrderAccuracyCard: OrderAccuracyCard,
    DeliveryTimeCard: DeliveryTimeCard,
    PackagingCostsCard: PackagingCostsCard,
    WarehouseProductivityCard: WarehouseProductivityCard,
    OrderVolumeCard: OrderVolumeCard,
    ConversionRateCard: ConversionRateCard,
    TrafficSourcesCard: TrafficSourcesCard,
    BounceRateCard: BounceRateCard,
    SessionDurationCard: SessionDurationCard,
    ProductViewsCard: ProductViewsCard,
    SearchAnalyticsCard: SearchAnalyticsCard,
    CheckoutAbandonmentCard: CheckoutAbandonmentCard,
    MobileVsDesktopCard: MobileVsDesktopCard,
    PeakHoursCard: PeakHoursCard,
    CustomerJourneyCard: CustomerJourneyCard,
  }
}

type CurrentBlockProps = {
  group: string;
  bid: string;
  reloadKey: number;
  previewSize?: CardPreviewSize;
};

const CurrentBlock: React.FC<CurrentBlockProps> = ({ group, bid, reloadKey, previewSize = 'large' }) => {
  const component = blocksdict[group]?.[bid];

  if (!component) {
    console.error(`Component not found: group="${group}", bid="${bid}"`);
    return (
      <div className="p-6 border border-red-300 rounded-xl bg-red-50 dark:bg-red-900/20">
        <p className="text-red-600 dark:text-red-400">
          Component not found: {group}/{bid}
        </p>
      </div>
    );
  }

  const DensityComponent = withCardDensity(component, bid);
  const CustomComponent = dynamic(() => Promise.resolve(DensityComponent), { ssr: false });
  return <CustomComponent key={reloadKey} isInteractive={true} className={`h-full w-full vm-card-size-${previewSize}`} />;
};

type VectorMotionBlockProps = {
  bid: string;
  group: string;
};

type CardPreviewSize = 'small' | 'medium' | 'large';

export function VectorMotionBlock({ bid, group }: VectorMotionBlockProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [previewSize, setPreviewSize] = useState<CardPreviewSize>('large');
  const handleRefresh = () => {
    setReloadKey(prev => prev + 1);
  };

  const previewFrame = {
    small: 'h-[280px] w-[280px]',
    medium: 'h-full w-[440px]',
    large: 'h-full w-full',
  }[previewSize];

  return (
    <div className='relative h-110'>
      <div className='absolute -top-12 right-0 flex items-center gap-2'>
        <div className='flex items-center rounded-lg border border-border bg-background p-1 shadow-sm' aria-label='Card preview size'>
          {(['small', 'medium', 'large'] as const).map((size) => (
            <button
              key={size}
              type='button'
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                previewSize === size
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
              onClick={() => {
                setPreviewSize(size);
              }}
              aria-pressed={previewSize === size}
            >
              {size}
            </button>
          ))}
        </div>
        <button
          className='rounded-full px-2 outline-1 bg-forground-50 dark:outline-white hover:scale-125 hover:bg-accent-50 dark:hover:bg-forground cursor-pointer'
          onClick={handleRefresh}
          aria-label='Refresh block'
          title='Refresh block'
        >
          &#x21bb;
        </button>
      </div>
      <div className={`mx-auto transition-[width,height] duration-300 ${previewFrame}`}>
        <CurrentBlock group={group} bid={bid} reloadKey={reloadKey} previewSize={previewSize} />
      </div>
    </div>
  );
}
