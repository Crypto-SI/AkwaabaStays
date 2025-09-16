const roadmapItems = [
  {
    quarter: 'Q1 2024',
    title: 'Foundation',
    tasks: ['SPV & Legal Setup', 'Pilot Property Permits'],
    status: 'completed',
  },
  {
    quarter: 'Q2 2024',
    title: 'Launch',
    tasks: ['Token Security Offering', 'Begin Construction'],
    status: 'in-progress',
  },
  {
    quarter: 'Q3 2024',
    title: 'Operations',
    tasks: ['First Rentals Live', 'Payout System Active'],
    status: 'upcoming',
  },
  {
    quarter: 'Q4 2024',
    title: 'Growth',
    tasks: ['Expansion Scouting', 'Community Governance v1'],
    status: 'upcoming',
  },
];

const Roadmap = () => {
  return (
    <section className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Roadmap</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our journey to revolutionize real estate in Africa.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block"></div>
          <div className="space-y-12 md:space-y-0">
            {roadmapItems.map((item, index) => (
              <div key={index} className="md:grid md:grid-cols-2 md:items-center md:gap-8">
                <div className={`md:flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start md:col-start-2'}`}>
                  <div className={`text-center md:text-left ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <p className="font-bold text-accent">{item.quarter}</p>
                    <h3 className="text-2xl font-bold text-primary">{item.title}</h3>
                  </div>
                </div>

                <div className={`relative ${index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'}`}>
                  <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-border md:block"></div>
                  <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary md:block"></div>

                  <div className="mt-4 md:mt-0 p-6 rounded-lg bg-card shadow-md md:w-10/12 lg:w-3/4
                    ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}"
                  >
                    <ul className="space-y-2">
                      {item.tasks.map((task, i) => (
                        <li key={i} className="flex items-center">
                          <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
