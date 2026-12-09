
/* =========================================
   SKILLS SECTION
   Project: Personal Portfolio Website
   Purpose: Fetch and Render Skills Data
   ========================================= */

const SKILLS_DATA_URL = "./src/data/skill.json";

/**
 * Fetch skills data from JSON file.
 *
 * @returns {Promise<Array|null>}
 */
async function fetchSkillsData() {
    try {
        const response = await fetch(SKILLS_DATA_URL);

        if (!response.ok) {
            throw new Error(
                `Failed to fetch skills data: ${response.status}`
            );
        }

        const data = await response.json();

        if (
            !data ||
            !Array.isArray(data.categories)
        ) {
            throw new Error("Invalid skills data structure.");
        }

        return data.categories;

    } catch (error) {
        console.error("Skills Data Error:", error);
        return null;
    }
}

/**
 * Create an individual skill category card.
 *
 * @param {Object} category
 * @returns {HTMLElement}
 */
function createSkillCard(category) {
    const card = document.createElement("article");

    card.className = "skill-category-card";
    card.id = category.id;

    const number = document.createElement("span");
    number.className = "skill-category-number";
    number.textContent = category.number;

    const title = document.createElement("h3");
    title.textContent = category.title;

    const description = document.createElement("p");
    description.textContent = category.description;

    const skillList = document.createElement("ul");
    skillList.className = "skill-list";

    category.skills.forEach((skill) => {
        const listItem = document.createElement("li");

        listItem.textContent = skill;

        skillList.appendChild(listItem);
    });

    card.append(
        number,
        title,
        description,
        skillList
    );

    return card;
}

/**
 * Render all skill categories.
 *
 * @returns {Promise<void>}
 */
async function renderSkills() {
    const skillsContainer = document.getElementById(
        "skills-container"
    );

    if (!skillsContainer) {
        console.error("Skills container not found.");
        return;
    }

    const categories = await fetchSkillsData();

    if (!categories) {
        skillsContainer.textContent =
            "Unable to load skills information.";

        return;
    }

    const fragment = document.createDocumentFragment();

    categories.forEach((category) => {
        fragment.appendChild(createSkillCard(category));
    });

    skillsContainer.replaceChildren(fragment);
}

/**
 * Initialize Skills Section.
 *
 * @returns {Promise<void>}
 */
export async function initializeSkills() {
    await renderSkills();
}
