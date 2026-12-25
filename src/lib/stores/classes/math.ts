import type Accordiontype from '#lib/stores/accordion_tabs_types.ts';

export default [
  {
    header: 'Statistics 1',
    tab_list: [
      {
        tab_name: 'Data Analysis on Births',
        resource: '/papers/Data Analysis on Births.pdf',
        isCode: false
      }
    ]
  },
  {
    header: 'Physics 1',
    tab_list: [
      { tab_name: 'Archimedes Principle', resource: '/papers/Archimedes Principle.pdf', isCode: false },
      {
        tab_name: 'Conservation Angular Momentum',
        resource: '/papers/Conservation Angular Momentum.pdf',
        isCode: false
      },
      { tab_name: 'Moment of Inertia', resource: '/papers/Moment of Inertia.pdf', isCode: false },
      { tab_name: 'Error Analysis', resource: '/papers/Error Analysis.pdf', isCode: false },
      { tab_name: 'Data Analysis', resource: '/papers/Data Analysis.pdf', isCode: false },
      { tab_name: 'Centripetal Force', resource: '/papers/Centripetal Force.pdf', isCode: false },
      { tab_name: 'Ballistic Pendulum', resource: '/papers/Ballistic Pendulum.pdf', isCode: false }
    ]
  },
  {
    header: 'Physics 2',
    tab_list: [
      { tab_name: 'Electricity', resource: '/papers/Electricity.pdf', isCode: false },

      { tab_name: 'Electric Fields', resource: '/papers/Electric Fields.pdf', isCode: false },
      { tab_name: 'Magnetism', resource: '/papers/Magnetism.pdf', isCode: false },
      { tab_name: 'Loop and Junction', resource: '/papers/loop and junction.pdf', isCode: false },
      {
        tab_name: 'Charge to Mass Ratio Electron',
        resource: '/papers/Charge to Mass Ratio Electron.pdf',
        isCode: false
      },
      { tab_name: 'The Oscilloscope', resource: '/papers/The Oscilloscope.pdf', isCode: false },
      { tab_name: 'Electromagnetism', resource: '/papers/Electromagnetism.pdf', isCode: false },
      { tab_name: 'Energy in Fields', resource: '/papers/Energy in Fields.pdf', isCode: false }
    ]
  },
  {
    header: 'Chemistry 1',
    tab_list: [
      { tab_name: 'Experiments 0-8 Rubric', resource: '/math/RubricforExperiments 0-8.pdf', isCode: false },
      {
        tab_name: 'Experiment 1: Glassware and Uncertainty',
        resource: '/math/Experiment_1_Glassware_and_Uncertainty.pdf',
        isCode: false
      },
      { tab_name: 'Density of Liquids (Lab 2)', resource: '/papers/Density of Liquids.pdf', isCode: false },
      {
        tab_name: 'Experiment 3: Chemical Nomenclature',
        resource: '/math/Experiment_3_Chemical_Nomenclature.pdf',
        isCode: false
      },
      { tab_name: 'Limiting Reactant Report (Lab 4)', resource: '/papers/Limiting Reactant Report.pdf', isCode: false },
      {
        tab_name: 'Experiment 5: Stock Solution and Dilutions',
        resource: '/math/Experiment_5_Stock_Solution_and_Dilutions.pdf',
        isCode: false
      },
      {
        tab_name: 'Experiment 6: Acid Base Titrations',
        resource: '/math/Experiment_6_Acid_Base_Titrations.pdf',
        isCode: false
      },
      {
        tab_name: 'Experiment 7: Determination of Molar Volume',
        resource: '/math/Experiment_7_Determination_of_Molar_Volume.pdf',
        isCode: false
      },
      {
        tab_name: 'Experiment 8: Calorimetry and Hess Law',
        resource: '/math/Experiment_8_Calorimetry_and_Hess_Law.pdf',
        isCode: false
      }
    ]
  },
  {
    header: 'Computational Linear Algebra',
    tab_list: [
      { tab_name: 'Notes', resource: '/math/Computational Linear Algebra.pdf', isCode: false },
      { tab_name: 'Labs Rubric', resource: '/math/ComputationalLinearAlgebraRubricLabs.pdf', isCode: false },
      { tab_name: 'Lab 1', resource: '/math/lab1.m', isCode: true },
      { tab_name: 'Lab 1: My Sphere', resource: '/math/lab1mysphere.m', isCode: true },
      { tab_name: 'Lab 2', resource: '/math/lab2.m', isCode: true },
      { tab_name: 'Lab 3', resource: '/math/lab3.m', isCode: true },
      { tab_name: 'Lab 4', resource: '/math/lab4.m', isCode: true },
      { tab_name: 'Lab 4: Guess', resource: '/math/lab4guess.m', isCode: true },
      { tab_name: 'Lab 4: Lines', resource: '/math/lab4lines.m', isCode: true },
      { tab_name: 'Lab 4: Subimage', resource: '/math/lab4subim.m', isCode: true },
      { tab_name: 'Lab 5', resource: '/math/lab5.m', isCode: true },
      { tab_name: 'Lab 5: MAS31145', resource: '/math/lab5mas31145.m', isCode: true },
      { tab_name: 'Lab 6', resource: '/math/lab6.m', isCode: true }
    ]
  }
] as Accordiontype[];
