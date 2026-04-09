type MetricCardProps = {
    title: string;
    value: string;
  };
  
  export default function MetricCard({ title, value }: MetricCardProps) {
    return (
      <div className="min-h-[220px] rounded-3xl border border-[#bbb1a5] bg-[#f8f8f8] p-6 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        <h3 className="max-w-[260px] text-[20px] font-semibold leading-8 text-[#211d19]">
          {title}
        </h3>
  
        <div className="flex h-[130px] items-center justify-center">
          <span className="text-6xl font-semibold tracking-tight">{value}</span>
        </div>
      </div>
    );
  }