<script lang="ts">
  import {
    class_showcase,
    class_history,
  } from "#lib/stores/classes/class_history.js";
  import MainContent from "#lib/components/MainContent.svelte";
  import { resolve } from "$app/paths";
</script>

<MainContent>
  <br />
  <h2>My Class Showcase</h2>
  <hr />
  <br />
  <p>Here the showcases for my classes</p>
  <br />
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each Object.entries(class_showcase) as [class_name, class_link] (class_name)}
      <a
        href={resolve(class_link as any)}
        class="rounded-xl border border-primary-320 bg-white p-4 text-center text-gray-700 transition-colors hover:bg-primary-320/10 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-primary-320/20"
      >
        {class_name}
      </a>
    {/each}
  </div>
  <br />
  <h2>My Class History</h2>
  <hr />
  <br />
  <p>Here is the list of classes I have taken with their syllabus links.</p>
  <br />
  <div class="space-y-6">
    {#each Object.entries(class_history) as [section, class_dict] (section)}
      <table
        class="w-full border-collapse border border-gray-300 text-left text-gray-700 dark:border-gray-600 dark:text-gray-200"
      >
        <thead>
          <tr>
            <th
              colspan="2"
              class="border border-gray-300 bg-gray-100 px-4 py-2 dark:border-gray-600 dark:bg-gray-700"
            >
              {section}
            </th>
          </tr>
          <tr>
            <th
              class="w-1/2 border border-gray-300 px-4 py-2 dark:border-gray-600"
              >Class</th
            >
            <th
              class="w-1/2 border border-gray-300 px-4 py-2 dark:border-gray-600"
              >Syllabus</th
            >
          </tr>
        </thead>
        <tbody>
          {#each Object.entries(class_dict) as [class_name, syllabus] (class_name)}
            <tr>
              <td
                class="w-1/2 border border-gray-300 px-4 py-2 dark:border-gray-600"
                >{class_name}</td
              >
              <td
                class="w-1/2 border border-gray-300 px-4 py-2 dark:border-gray-600"
              >
                {#if syllabus === ""}
                  None
                {:else}
                  <a
                    class="text-blue-600 underline dark:text-blue-400"
                    href={resolve(
                      ((("/syllabi/" + syllabus) as string) + ".pdf") as any,
                    )}>Syllabus</a
                  >
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {/each}
  </div>
  <br />
  <br />
</MainContent>
