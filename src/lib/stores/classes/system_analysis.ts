import type Accordiontype from '#lib/stores/accordion_tabs_types.ts';

export default [
  {
    header: 'Final Report Project',
    tab_list: [
      {
        tab_name: 'Final Project',
        resource: '/Systems_Analysis/Final Project.pdf',
        isCode: false
      },
      {
        tab_name: 'Presentation',
        resource: '/Systems_Analysis/Presentation.pdf',
        isCode: false
      },
      {
        tab_name: 'Requirement Modeling',
        resource: '/Systems_Analysis/Requirement Modeling.pdf',
        isCode: false
      }
    ]
  },
  {
    header: 'Software Verification Assignments',
    tab_list: [
      { tab_name: 'Assignment 1', resource: '/software_verification/Assignment1.pdf', isCode: false },
      { tab_name: 'Assignment 3', resource: '/software_verification/Assignment3.pdf', isCode: false },
      { tab_name: 'Assignment 4', resource: '/software_verification/Assignment4.pdf', isCode: false },
      { tab_name: 'Assignment 5', resource: '/software_verification/Assignment5.pdf', isCode: false },
      { tab_name: 'Assignment 6', resource: '/software_verification/Assignment6.pdf', isCode: false },
      { tab_name: 'Assignment 7', resource: '/software_verification/Assignment7.pdf', isCode: false },
      { tab_name: 'Assignment 8', resource: '/software_verification/Assignment8.pdf', isCode: false },
      { tab_name: 'Assignment 9', resource: '/software_verification/Assignment9.pdf', isCode: false },
      { tab_name: 'Assignment 10', resource: '/software_verification/Assignment10.pdf', isCode: false },
      { tab_name: 'Assignment 11', resource: '/software_verification/Assignment11.pdf', isCode: false },
      { tab_name: 'Assignment 12', resource: '/software_verification/Assignment12.pdf', isCode: false },
      { tab_name: 'Assignment 13', resource: '/software_verification/Assignment13.pdf', isCode: false },
      { tab_name: 'Assignment 14', resource: '/software_verification/Assignment14.pdf', isCode: false },
      { tab_name: 'Assignment 15', resource: '/software_verification/Assignment15.pdf', isCode: false }
    ]
  },
  {
    header: 'Software Verification Project Documents',
    tab_list: [
      {
        tab_name: 'Final Document',
        resource: '/software_verification/Final Document.pdf',
        isCode: false
      },
      {
        tab_name: 'Software Design Specification',
        resource: '/software_verification/Software Design Specification.pdf',
        isCode: false
      },
      {
        tab_name: 'Software Requirements Specification',
        resource: '/software_verification/Software Requirements Specification.pdf',
        isCode: false
      }
    ]
  },
  {
    header: 'Software Verification Java Code',
    tab_list: [
      {
        tab_name: 'BoundedQueueTest',
        resource: '/software_verification/BoundedQueueTest.java',
        isCode: true
      },
      {
        tab_name: 'Main',
        resource: '/software_verification/Main.java',
        isCode: true
      },
      {
        tab_name: 'ThermostatTest',
        resource: '/software_verification/ThermostatTest.java',
        isCode: true
      }
    ]
  },
  {
    header: 'Algorithm Design Assignments',
    tab_list: [
      {
        tab_name: 'Assignment 1: Complexity Analysis',
        resource: '/algorithm_design/Assignment_1_ComplexityAnalysis.pdf',
        isCode: false
      },
      {
        tab_name: 'Assignment 2: Divide and Conquer',
        resource: '/algorithm_design/Assignment_2_DivideAndConquer.pdf',
        isCode: false
      },
      {
        tab_name: 'Assignment 3: Graph Algorithms',
        resource: '/algorithm_design/Assignment_3_GraphAlgorithms.pdf',
        isCode: false
      },
      {
        tab_name: 'Assignment 4: Greedy Algorithms',
        resource: '/algorithm_design/Assignment_4_GreedyAlgorihms.pdf',
        isCode: false
      },
      {
        tab_name: 'Assignment 5: Dynamic Programming',
        resource: '/algorithm_design/Assignment_5_DynamicProgramming.pdf',
        isCode: false
      },
      {
        tab_name: 'Assignment 6: Backtracking and Branch and Bound',
        resource: '/algorithm_design/Assignment_6_BackTracking_and_BB.pdf',
        isCode: false
      },
      {
        tab_name: 'Presentation',
        resource: '/algorithm_design/Presentation.pdf',
        isCode: false
      }
    ]
  }
] as Accordiontype[];
