import { Calendar, MapPin, Building2, ChevronRight } from 'lucide-react';
import { getTechColor, getTechIcon } from '../../utils/techColors';
import { useDisclosureList } from '../../hooks/useDisclosureList';

const ExperienceDetails = ({ exp }) => (
    <div className="animate-fade-in">
      {/* Company Header */}
      <div className="flex items-start justify-between mb-1">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
            {exp.position}
          </h3>
          <div className="flex items-center text-lg text-blue-600 dark:text-blue-400 font-semibold mb-1">
            <Building2 className="w-5 h-5 mr-2" />
            {exp.company}
          </div>
        </div>
        {exp.logo && (
          <div className="w-16 h-16 rounded-lg overflow-hidden shadow-md">
            <img
              src={exp.logo}
              alt={`${exp.company} logo`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      {/* Location and Duration */}
      <div className="flex flex-wrap items-center gap-4 mb-2 text-gray-600 dark:text-gray-400">
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{exp.location}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          <span>
            {exp.startDate} - {exp.endDate}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <h4 className="text-base font-semibold text-gray-800 dark:text-white mb-3">Key Responsibilities</h4>
        <ul className="space-y-3">
          {exp.description.map((item, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      {exp.tech && exp.tech.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Technologies Used</h4>
          <div className="flex flex-wrap gap-3">
            {exp.tech.map((tech, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getTechColor(tech)} text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-default flex items-center gap-2`}>
                  <span>{getTechIcon(tech)}</span>
                  <span>{tech}</span>
                </div>
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
);

const Experience = ({ experience }) => {
  const { isDesktop, selected: selectedExperience, isOpen, toggle, buttonRefs } = useDisclosureList();

  if (!experience || experience.length === 0) {
    return (
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white">
            Professional Experience
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400">No experience data available.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-12 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-10 text-gray-800 dark:text-white">
          Professional Experience
        </h2>
        
        <div className="w-full">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar Navigation (an accordion below lg) */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <div className="sticky top-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Roles</h3>
                <nav className="space-y-2" aria-label="Roles">
                  {experience.map((exp, index) => {
                    const expanded = isOpen(index);
                    const panelId = isDesktop ? 'experience-details' : `experience-details-${exp.id}`;
                    return (
                      <div key={exp.id}>
                        <button
                          type="button"
                          id={`experience-button-${exp.id}`}
                          ref={(el) => { buttonRefs.current[index] = el; }}
                          onClick={() => toggle(index)}
                          aria-expanded={expanded}
                          aria-controls={expanded ? panelId : undefined}
                          className={`w-full text-left p-4 rounded-lg transition-all duration-300 group ${
                            expanded
                              ? 'bg-blue-600 text-white shadow-lg'
                              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-200 dark:border-gray-600'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-base truncate">
                                {exp.position}
                              </h4>
                              <p className="text-sm truncate opacity-75">
                                {exp.company}
                              </p>
                              <p className="text-sm truncate opacity-60 flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {exp.startDate} - {exp.endDate}
                              </p>
                            </div>
                            <ChevronRight 
                              className={`w-4 h-4 transition-transform duration-300 ${
                                expanded ? 'rotate-90' : 'group-hover:translate-x-1'
                              }`} 
                            />
                          </div>
                        </button>

                        {/* Below lg the details open directly under the button */}
                        {!isDesktop && expanded && (
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={`experience-button-${exp.id}`}
                            className="mt-2 bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-600"
                          >
                            <ExperienceDetails exp={exp} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Main Content (lg and up) */}
            {isDesktop && (
              <div className="flex-1 min-w-0">
                <div id="experience-details" className="bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 min-h-[500px]">
                  {experience[selectedExperience] && (
                    <ExperienceDetails exp={experience[selectedExperience]} />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
