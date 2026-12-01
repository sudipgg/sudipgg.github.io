
import styles from "./Project.module.css";

export default function Projects({ darkMode }) {
  const projects = [
    {
      id: 0,
      name: "Spam message detection",
      link: "https://spamdetection.sudipshrestha.space/",
      description: (
        <>
          My first Machine learning application hosted online through AWS,
          in my subdomain. It detects if the text entered is spam
          or not. Details of the repository and hosting are in the github
          README{' '}
          <a
            href="https://github.com/sudipgg/spam-ham"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.descriptionLink}
            onClick={(e) => e.stopPropagation()}
          >
            here
          </a>.
        </>
      )
    },
    {
      id: 1,
      name: "Perplexity clone",
      link: "https://github.com/sudipgg/perplex_city",
      description:
        `
        It's a clone of perplexity. It uses LLM to answer user questions
        without hallucination. It makes use of web search followed by
        retrieval of information from those web pages, followed by
        chunking and augmenting necessary information to produce final
        answer.
        `,
    },
    {
      id: 2,
      name: "Plant disease detection",
      link: "https://github.com/sudipgg/plant_disease_detection_FYP",
      description:
        `
        This was a final year project to detect plant diseases using
        images of plant leaves. It was a mobile application made using
        React Native and FastAPI with the CNN models created and tested
        using tensorflow. Transfer learning was also used.
        `,
    },
    {
      id: 3,
      name: "Agent Murdock",
      link: "https://github.com/sudipgg/agent_murdock",
      description:
        `
        It's my first agentic system implementation. Created in langgraph,
        the purpose of the agent was to answer user questions using either
        the vector database or web search.
        `,
    },
  ];
  return (
    <>
      <h2 className={styles.name}>Life's work: </h2>
      <div className={darkMode ? styles.darkOuterDiv : styles.outerDiv}>
        {projects.map((project) => (
          <a
            href={project.link}
            className={darkMode ? styles.darkerElement : styles.element}
          >
            <div
              className={darkMode ? styles.darkProjectList : styles.projectList}
              key={project.id}
            >
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
