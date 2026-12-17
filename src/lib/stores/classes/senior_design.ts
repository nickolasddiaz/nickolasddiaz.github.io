import type Accordiontype from '#lib/stores/accordion_tabs_types.ts';

export default [
  {
    header: 'Senior Design Documents',
    tab_list: [
      {
        tab_name: 'Capstone 2 Progress Memo 1',
        resource: '/senior_design/Capstone 2 Progress Memo 1.pdf',
        isCode: false
      },
      {
        tab_name: 'Capstone Spring 2026 Final Report',
        resource: '/senior_design/Capstone Spring 26 Final Report.pdf',
        isCode: false
      },
      {
        tab_name: 'Capstone Fall 2025 Final Report',
        resource: '/senior_design/Capstone_FA2025_Final_Report.pdf',
        isCode: false
      },
      {
        tab_name: 'Capstone Fall 2025 Team Contract',
        resource: '/senior_design/Capstone_FA2025_Team_Contract_Signed.pdf',
        isCode: false
      },
      {
        tab_name: 'Executive Summary and Infographic',
        resource: '/senior_design/Executive Summary and Infographic.pdf',
        isCode: false
      },
      {
        tab_name: 'In Class Presentation 1 - Spring 2026',
        resource: '/senior_design/In Class Presentation 1 - Spring 2026.pdf',
        isCode: false
      },
      {
        tab_name: 'Initial Needs List',
        resource: '/senior_design/Initial Needs List.pdf',
        isCode: false
      },
      {
        tab_name: 'Presentation',
        resource: '/senior_design/Presentation.pdf',
        isCode: false
      },
      {
        tab_name: 'Presentation 1 Final',
        resource: '/senior_design/Presentation_1_Final.pdf',
        isCode: false
      },
      {
        tab_name: 'Presentation 2',
        resource: '/senior_design/Presentation_2.pdf',
        isCode: false
      }
    ]
  },
  {
    header: 'Senior Design Prototype',
    tab_list: [
      {
        tab_name: 'First Prototype',
        resource: '/senior_design/first_prototype.html',
        isCode: false
      },
      {
        tab_name: 'README',
        resource: '/senior_design/Prototype/README.md',
        isCode: true
      },
      {
        tab_name: 'Application',
        resource: '/senior_design/Prototype/app.py',
        isCode: true
      },
      {
        tab_name: 'Chat UI',
        resource: '/senior_design/Prototype/chat_UI.py',
        isCode: true
      },
      {
        tab_name: 'Constants',
        resource: '/senior_design/Prototype/constants.py',
        isCode: true
      },
      {
        tab_name: 'Database Connection',
        resource: '/senior_design/Prototype/db_connection.py',
        isCode: true
      },
      {
        tab_name: 'Demo',
        resource: '/senior_design/Prototype/demo.py',
        isCode: true
      },
      {
        tab_name: 'Prototype HTML',
        resource: '/senior_design/Prototype/index.html',
        isCode: true
      },
      {
        tab_name: 'Insert Fake Data',
        resource: '/senior_design/Prototype/insert_fake_data.py',
        isCode: true
      },
      {
        tab_name: 'OpenRouter Client',
        resource: '/senior_design/Prototype/openrouter_client.py',
        isCode: true
      },
      {
        tab_name: 'Database Schema',
        resource: '/senior_design/Prototype/schema.sql',
        isCode: true
      },
      {
        tab_name: 'JavaScript',
        resource: '/senior_design/Prototype/script.js',
        isCode: true
      },
      {
        tab_name: 'Search Database',
        resource: '/senior_design/Prototype/search_DB.py',
        isCode: true
      },
      {
        tab_name: 'Search UI',
        resource: '/senior_design/Prototype/search_UI.py',
        isCode: true
      },
      {
        tab_name: 'Stylesheet',
        resource: '/senior_design/Prototype/style.css',
        isCode: true
      }
    ]
  },
  {
    header: 'Senior Design Demonstrations',
    tab_list: [
      {
        tab_name: 'Chatbot Video Demonstration',
        resource:
          'https://archive.org/download/specialist-matching/Sharepoint%20Capstone/Video%20Demonstration/chat_bot.ia.mp4',
        isCode: false
      },
      {
        tab_name: 'Prototype Screenshot',
        resource:
          'https://archive.org/download/specialist-matching/Sharepoint%20Capstone/Video%20Demonstration/prototyp%20screenshot.png',
        isCode: false
      },
      {
        tab_name: 'Search Bar Video Demonstration',
        resource:
          'https://archive.org/download/specialist-matching/Sharepoint%20Capstone/Video%20Demonstration/search_bar.ia.mp4',
        isCode: false
      }
    ]
  }
] as Accordiontype[];
