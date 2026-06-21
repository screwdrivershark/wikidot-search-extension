const searchForm = document.querySelector("#search-top-box-form");
if (searchForm) {
  // useCapture=true is needed to prevent the original search (although we generally open the new site before that anyway)
  searchForm.addEventListener("submit", doExternalSearch, true);
} else {
  console.debug("Unable to find Wikidot search form");
}

/**
 * @param {SubmitEvent} e
 */
function doExternalSearch(e) {
  e.preventDefault();
  e.stopPropagation();
  console.log(e);

  const form = e.currentTarget;
  const formData = new FormData(form);
  const originalQuery = formData.get("query");
  console.log(formData);

  const externalSearchQuery = `site:${location.hostname} ${originalQuery}`;
  const url = new URL("https://www.google.com/search");
  url.searchParams.set("q", externalSearchQuery);
  console.log(url);

  location.href = url;
}
