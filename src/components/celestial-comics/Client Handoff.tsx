import {
  Handshake,
  Server,
  Database,
  CreditCard,
  ShieldCheck,
  ClipboardList,
  Package,
  BookOpen,
} from "lucide-react";

function Handoff() {
  const handoffAreas = [
    {
      icon: Server, title: "Hosting and custom domain", label: "Netlify · Namecheap", color: "purple",
      description: "The website was delivered on the client's custom domain. Deployment configuration and environment settings had to be coordinated with the hosting transfer.",
      bullets: ["Client-controlled hosting and domain setup", "Deployment and serverless configuration reviewed during the transition", "Domain and business email treated as separate operational services"],
    },
    {
      icon: Database, title: "Backend and administration", label: "Supabase", color: "pink",
      description: "The handoff included the database and client admin access so content and account workflows could be operated without direct developer intervention.",
      bullets: ["Authentication, relational data and media storage", "Client admin access for content and product operations", "Operational responsibilities documented in the handoff guide"],
    },
    {
      icon: CreditCard, title: "Payment integration", label: "Integration delivered", color: "purple",
      description: "The payment integration was completed and validated in Stripe’s test environment. Production activation was left to the client through their own payment credentials and account configuration.",
      bullets: ["Product creation through the site's admin interface", "Test checkout and return flow", "Client-owned production credentials and account activation guidance"],
    },
    {
      icon: ShieldCheck, title: "Configuration and ongoing ownership", label: "Operational security", color: "pink",
      description: "The handoff guide covered secure configuration, maintenance, troubleshooting and the connected service accounts. Sensitive configuration values are intentionally excluded from this portfolio.",
      bullets: ["Keep privileged credentials in service dashboards", "Review access and service limits as needs change", "Re-test critical workflows after configuration changes"],
    },
  ];
  const operations = [
    { icon: ClipboardList, title: "Client-managed content", description: "The admin interface supports stories, story pages, homepage and team content, products, users, vote balances, voting rounds and orders." },
    { icon: BookOpen, title: "Documentation delivered", description: "I sent the client a handoff guide on July 9, 2026 covering ownership, service responsibilities, costs, limitations, admin operations and maintenance." },
    { icon: Package, title: "Order operations", description: "The platform includes order records and administrative status tracking. Actual shipping and physical fulfillment remain business responsibilities, with automation a possible future enhancement." },
  ];
  const fulfillmentOptions = [
    { title: "Manual fulfillment", subtitle: "Existing operational path", points: ["Review order details in the admin interface", "Coordinate physical shipping outside the website", "Maintain order status as items are fulfilled"] },
    { title: "Third-party fulfillment", subtitle: "Potential future extension", points: ["Integrate a shipping or print-on-demand provider", "Evaluate operational costs and reliability", "Validate the integration before use with real orders"] },
    { title: "Expanded order tooling", subtitle: "Potential future extension", points: ["Extend existing order status tracking", "Add reporting and operational visibility", "Improve reconciliation and exception handling"] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block bg-purple-500/10 border border-purple-500/30 rounded-full px-6 py-2 mb-6">
          <span className="text-purple-300 text-sm font-medium">
            Delivered · July 2026
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Delivery & Client Handoff
        </h1>

        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          A paid commercial engagement completed with a custom-domain deployment, client-controlled infrastructure, and operational documentation.
        </p>
      </div>

      {/* Overview */}
      <div className="bg-slate-900/50 border border-purple-500/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm mb-12">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Handshake className="w-6 h-6 text-purple-400" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Why Handoff Matters
            </h2>
            <p className="text-slate-300 leading-relaxed">
              My first freelance engagement went beyond building an application. I guided the client through the transition from development to ownership, including hosting, domain, database access and payment integration. The project was paid in full, and the client received the handoff guide on July 9, 2026. I continued to help with post-delivery service questions.
            </p>
          </div>
        </div>
      </div>

      {/* Handoff Areas */}
      <div className="space-y-8 mb-16">
        {handoffAreas.map((area, index) => {
          const Icon = area.icon;

          const colorClasses = {
            purple: {
              border: "border-purple-500/30",
              text: "text-purple-400",
              iconBg: "bg-purple-500/20",
              badge:
                "bg-purple-500/10 border-purple-500/30 text-purple-300",
            },
            pink: {
              border: "border-pink-500/30",
              text: "text-pink-400",
              iconBg: "bg-pink-500/20",
              badge: "bg-pink-500/10 border-pink-500/30 text-pink-300",
            },
          };

          const colors = colorClasses[area.color as keyof typeof colorClasses];

          return (
            <div
              key={index}
              className={`bg-slate-900/50 border ${colors.border} rounded-2xl p-8 backdrop-blur-sm`}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-12 h-12 ${colors.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>

                <div className="flex-1">
                  <div
                    className={`inline-block px-3 py-1 rounded-full border text-xs font-medium mb-3 ${colors.badge}`}
                  >
                    {area.label}
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-3">
                    {area.title}
                  </h2>

                  <p className="text-slate-300 leading-relaxed mb-5">
                    {area.description}
                  </p>

                  <div className="space-y-3">
                    {area.bullets.map((bullet, bulletIndex) => (
                      <div key={bulletIndex} className="flex items-start gap-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${area.color === "purple" ? "bg-purple-400" : "bg-pink-400"}`}
                        />
                        <p className="text-slate-300 text-sm leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Operational Readiness */}
      <div className="bg-slate-900/50 border border-purple-500/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm mb-16">
        <h2 className="text-3xl font-bold text-white mb-8">
          Operational Readiness
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {operations.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-slate-950/60 border border-purple-500/20 rounded-xl p-6"
              >
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-purple-400" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fulfillment Planning */}
      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-8 md:p-12 backdrop-blur-sm mb-16">
        <h2 className="text-3xl font-bold text-white mb-6">
          Order Fulfillment Considerations
        </h2>

        <p className="text-slate-200 leading-relaxed mb-8 max-w-4xl">
          The order model includes status tracking and fulfillment information. Physical shipping is distinct from digital access and payment processing. The following options describe operational paths and possible future extensions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fulfillmentOptions.map((option, index) => (
            <div
              key={index}
              className="bg-slate-950/50 border border-purple-500/20 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-white mb-2">
                {option.title}
              </h3>
              <p className="text-purple-300 text-sm mb-4">{option.subtitle}</p>

              <div className="space-y-3">
                {option.points.map((point, pointIndex) => (
                  <div key={pointIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-pink-400 mt-2" />
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-slate-900/50 border border-purple-500/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-white mb-6">
          Delivery outcome & ongoing ownership
        </h2>
        <div className="space-y-4 text-slate-300 leading-relaxed">
          <p>The project was delivered and paid in full. The client received documentation and expressed interest in future work. Commercial terms and private correspondence are omitted.</p>
          <p>The Stripe integration was delivered and functionally validated in the test environment. The client retained responsibility for production account activation and credentials.</p>
          <p>Ongoing hosting, service subscriptions and content maintenance became client responsibilities after handoff. Future enhancements could include fulfillment automation, expanded reporting and formal regression testing.</p>
        </div>
      </div>
    </div>
  );
}

export default Handoff;