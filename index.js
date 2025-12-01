'use strict';

const courses = [
  {
    imgSrc: '1',
    type: 'Marketing',
    title: 'The Ultimate Google Ads Training Course',
    price: 100,
    author: 'Jerome Bell',
  },
  {
    imgSrc: '2',
    type: 'Management',
    title: 'Product Management Fundamentals',
    price: 480,
    author: 'Marvin McKinney',
  },
  {
    imgSrc: '3',
    type: 'HR & Recruiting',
    title: 'HR  Management and Analytics',
    price: 200,
    author: 'Leslie Alexander Li',
  },
  {
    imgSrc: '4',
    type: 'Marketing',
    title: 'Brand Management & PR Communications',
    price: 530,
    author: 'Kristin Watson',
  },
  {
    imgSrc: '5',
    type: 'Design',
    title: 'Graphic Design Basic',
    price: 500,
    author: 'Guy Hawkins',
  },
  {
    imgSrc: '6',
    type: 'Management',
    title: 'Business Development Management',
    price: 400,
    author: 'Dianne Russell',
  },
  {
    imgSrc: '7',
    type: 'Development',
    title: 'Highload Software Architecture',
    price: 600,
    author: 'Brooklyn Simmons',
  },
  {
    imgSrc: '8',
    type: 'HR & Recruiting',
    title: 'Human Resources – Selection and Recruitment',
    price: 150,
    author: 'Kathryn Murphy',
  },
  {
    imgSrc: '9',
    type: 'Design',
    title: 'User Experience. Human-centered Design',
    price: 250,
    author: 'Cody Fisher',
  },
].map(({ type, ...course }) => ({
  ...course,
  type: type.toLowerCase(),
}));

const allFilter = 'all';
let activeFilter = allFilter;
let inputValue = '';
const coursesFilters = document.querySelector('.courses__filters');
const coursesSearch = document.querySelector('.courses__search');
const coursesList = document.querySelector('.courses__list');
const loadButton = document.querySelector('.courses__load-button');

createFilters();

const coursesFilterButtons = document.querySelectorAll(
  '.courses__filter-button'
);

function getDataValueOfFilter(target) {
  return target.closest('[data-value]')?.dataset.value;
}

function setActiveFilter(target) {
  activeFilter = getDataValueOfFilter(target);

  coursesFilterButtons.forEach((filter) => {
    getDataValueOfFilter(filter) === activeFilter
      ? filter.classList.add('courses__filter-button--active')
      : filter.classList.remove('courses__filter-button--active');
  });
}

createCourses();

coursesFilters.addEventListener('click', ({ target }) => {
  if (getDataValueOfFilter(target)) {
    setActiveFilter(target);
  }

  createCourses();
});

coursesSearch.addEventListener('input', (e) => {
  inputValue = e.target.value.trim().toLowerCase();
  createCourses();
});

function createFilters() {
  const counterTypes = { all: courses.length };

  courses.forEach(({ type }) => {
    Object.hasOwn(counterTypes, type)
      ? counterTypes[type]++
      : (counterTypes[type] = 1);
  });

  coursesFilters.innerHTML = Object.entries(counterTypes)
    .map(
      ([courseName, counter]) => `
      <li class='courses__filter' data-value='${courseName}'>
        <button class='courses__filter-button ${
          activeFilter === courseName ? 'courses__filter-button--active' : ''
        }'>
        <span>${courseName}
          <sup>${counter}</sup>
        </span>
        </button>
      </li>
    `
    )
    .join('');
}

function getFilteredCourses() {
  return courses.filter(({ type, title }) => {
    const isOkType = type === activeFilter || activeFilter === allFilter;
    const isOkTitle = title.toLowerCase().includes(inputValue);

    return isOkType && isOkTitle;
  });
}

function createCourses() {
  coursesList.innerHTML = getFilteredCourses()
    .map(
      ({ imgSrc, type, title, price, author }) => `
      <li class="courses__list-item">
        <div 
          class="courses__list-item-img"
          loading='lazy'
          style="background-image: url('./images/${imgSrc || 'default'}.jpg')"
        ></div>

        <div class="courses__list-item-description">
          ${type && `<div class="courses__list-item-type">${type}</div>`}
          <div class="courses__list-item-title" title='${title}'>${
        title || 'No name'
      }</div>

         ${
           price || author
             ? `
              <div class="courses__list-item-price-author">
                ${
                  price
                    ? `<span class="courses__list-item-price">${price}</span>`
                    : ''
                }
                ${
                  author
                    ? `<span class="courses__list-item-author">${author}</span>`
                    : ''
                }
              </div>
            `
             : ''
         }
      </li>
    `
    )
    .join('');
}

loadButton.addEventListener('click', () => {
  loadButton.classList.add('courses__load-button--active');
  loadButton.disabled = true;

  setTimeout(() => {
    courses.push(...courses);
    createCourses();
    loadButton.classList.remove('courses__load-button--active');
    loadButton.disabled = false;
  }, 2000);
});
