# wikidot-search-extension

Search on Wikidot wikis has been broken for many years. With this extension a search will use an external search engine to work around this.

It won't (currently) work on wikis that aren't a subdomain of "wikidot.com".

## Development

`web-ext run -s src -u "http://lasthaiku.wikidot.com"`

`web-ext -s src lint`

If necessary, change ExecutionPolicy on Windows.

```
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Restricted
```

## Build

`web-ext -s src build`

## Icons

Created using <https://photopea.com>
