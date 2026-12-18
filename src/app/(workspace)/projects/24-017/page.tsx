import {
  PageFrame,
  ProjectHeader,
  SectionPlaceholder,
} from "@/components/layout/PageFrame";

export const metadata = { title: "Birch Street House · Overview" };

export default function ProjectPage() {
  return (
    <PageFrame header={<ProjectHeader />}>
      <SectionPlaceholder title="Overview" />
    </PageFrame>
  );
}
