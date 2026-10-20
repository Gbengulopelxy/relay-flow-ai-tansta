import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";

export function Provide() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">
          What We'll Provide...
        </h2>

        {/* Streamline Your Workflow */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-24 text-center md:text-left">
          <div className="flex-1 w-full relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform -rotate-3 transition-transform group-hover:rotate-0"></div>
            <img
              src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/qNPUk8OxQPReakBDHfcl/media/6857f1d9fcdab6e4f4e9b4ed.png"
              alt="Streamline Workflow"
              loading="lazy"
              className="relative z-10 rounded-3xl shadow-xl w-full object-cover aspect-square md:aspect-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Streamline Your Workflow
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Our automation software helps you optimize and streamline your
              business operations, eliminating bottlenecks and boosting
              productivity by automating repetitive tasks.
            </p>
            <ul className="space-y-4 mb-8 text-left inline-block">
              {[
                "Automate your client/customer pipeline and free up your time for more strategic work.",
                "Simplify team collaboration with integrated task management.",
                "Focus on growing your business instead of getting bogged down in manual work.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-600">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
            >
              <Link to="/Contact">Free Consultation</Link>
            </Button>
          </div>
        </div>

        {/* Our Work process */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20 mb-24 text-center md:text-left">
          <div className="flex-1 w-full relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 transition-transform group-hover:rotate-0"></div>
            <img
              src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/qNPUk8OxQPReakBDHfcl/media/6857f1d9fcdab674f1e9b4ec.png"
              alt="Our Work process"
              loading="lazy"
              className="relative z-10 rounded-3xl shadow-xl w-full object-cover aspect-square md:aspect-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our Work process
            </h3>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We design, build, and deploy AI-powered growth systems for local
              and national businesses. Our expertise sits at the intersection of
              three disciplines: advanced AI automation, intelligent website
              development, and strategic lead generation.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We don't believe in one-size-fits-all packages. Every business we
              work with gets a tailored consultation to understand their
              specific bottlenecks, goals, and customer journey. Then we build a
              system that plugs directly into how they work - not the other way
              around.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
            >
              <Link to="/Contact">Free Consultation</Link>
            </Button>
          </div>
        </div>

        {/* Who We Work With */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-24 text-center md:text-left">
          <div className="flex-1 w-full relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform -rotate-3 transition-transform group-hover:rotate-0"></div>
            <img
              src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/qNPUk8OxQPReakBDHfcl/media/6857f1d9077fbadf00c8f0f0.png"
              alt="Who We Work With"
              loading="lazy"
              className="relative z-10 rounded-3xl shadow-xl w-full object-cover aspect-square md:aspect-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Who We Work With
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              RelayFlow AI partners with small and medium-sized businesses
              across a wide range of industries - particularly those in home
              services, trades, and automotive sectors. If you rely on phone
              calls, web enquiries, and local search to win customers, we can
              help you grow.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
            >
              <Link to="/Contact">Free Demo</Link>
            </Button>
          </div>
        </div>

        {/* Our Story */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20 text-center md:text-left">
          <div className="flex-1 w-full relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 transition-transform group-hover:rotate-0"></div>
            <img
              src="https://vibe.filesafe.space/1775934324256015086/attachments/d746fbcc-1fd3-4239-86ef-fe84c53959c6.jpg"
              alt="Our Story"
              loading="lazy"
              className="relative z-10 rounded-3xl shadow-xl w-full object-cover aspect-square md:aspect-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-primary mb-4">Our Story</h3>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                RelayFlow AI was born from a simple but frustrating observation:
                brilliant, hardworking business owners were losing customers
                every single day - not because of poor service, not because of
                bad products, but because of missed calls, slow response times,
                and outdated systems.
              </p>
              <p>
                A plumber who couldn't answer the phone while under someone's
                sink. A roofer who lost a £3,000 job to a competitor because
                they replied to a web enquiry three hours too late. A cleaning
                company whose Google rating suffered because no one was
                systematically collecting reviews.
              </p>
              <p>
                These weren't big-business problems. They were everyday problems
                and they had modern, AI-powered solutions that most small
                businesses simply didn't know existed.
              </p>
              <p className="font-semibold text-gray-900">
                That realisation became RelayFlow AI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
