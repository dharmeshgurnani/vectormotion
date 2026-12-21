import React from "react";
import Link from "next/link";
import { PatientAdmissionsCard } from "@/components/vectormotion/blocks/medical/patient-admissions-card";
import { BedOccupancyCard } from "@/components/vectormotion/blocks/medical/bed-occupancy-card";
import { EmergencyDeptCard } from "@/components/vectormotion/blocks/medical/emergency-dept-card";
import { PatientSatisfactionCard } from "@/components/vectormotion/blocks/medical/patient-satisfaction-card";
import { VitalSignsCard } from "@/components/vectormotion/blocks/medical/vital-signs-card";
import { ViewAllCard } from "@/components/vectormotion/blocks/view-all-card";

export const MedicalBlockSection: React.FC = () => {
    return (
        <section className="w-full">
            <div className="flex gap-6 py-6 w-full border-b-2 justify-between">
                <h2 className="text-2xl">Medical</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                <Link href="/docs/medical/patient-admissions-card">
                    <PatientAdmissionsCard className="w-full h-90" />
                </Link>
                <Link href="/docs/medical/bed-occupancy-card">
                    <BedOccupancyCard className="w-full h-90" />
                </Link>
                <Link href="/docs/medical/emergency-dept-card">
                    <EmergencyDeptCard className="w-full h-90" />
                </Link>
                <Link href="/docs/medical/patient-satisfaction-card">
                    <PatientSatisfactionCard className="w-full h-90" />
                </Link>
                <Link href="/docs/medical/vital-signs-card">
                    <VitalSignsCard className="w-full h-90" />
                </Link>
                <ViewAllCard
                    className="w-full h-90"
                    industry="Medical"
                    docsLink="/blocks/medical"
                />
            </div>
        </section>
    );
};
