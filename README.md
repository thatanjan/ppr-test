- PPR is the architecture
- Cache components & 'use cache' are toolkit to implement and control PPR.
- All pages are dynamic by default.
<!-- 4. But you cannot use some thing like data fetching directly on the page components. but can be done through children components. -->
- But to use uncached data like fetching data or something that blocks the page from rendering like setTimeout or use any dynamic api like cookies
  - While using `searchParams`:
    ```javascript
    <Static searchParams={searchParams.then(search => search.sort)} />
    ```
- To make any component act as dynamic, Suspense has to be used.
  - But if the component uses dynamic features like data fetching, then those
    can be static or cached with 'use cache' directive.

- Some or maybe all dynamic api can't be used under 'use cache' directive like cookies.

- If the component needs to be dynamic but it doesn't use any dynamic api then the `connection` function can be used. Needs to be wrapped in Suspense component

- Everything is dynamic by default. Previously or without cache components, Nextjs tried to cache everything automatically, which could lead to unexpected behavior when adding dynamic code. Like fetching data.

- Does it need to be static/cached?
  - Yes, Will it never change?
    - yes, Use 'use cache' directive
    - No, Use the 'use cache' with some other function like cachelife, revalidate etc..
  - No, Don't use 'use cache'
