import PageWrapper from "../../components/PageWrapper";
import DashboardCard from "../../components/ui/DashboardCard";

export default function DashboardHome() {
  return (
    <PageWrapper title="Dashboard">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <DashboardCard title="Total Blogs" count="10" />
      <DashboardCard title="Published Blogs" count="7" />
      <DashboardCard title="Draft Blogs" count="3" />
    </div>
    </PageWrapper>
  );
}
