# pointless.nl

Source of [pointless.nl](https://pointless.nl), a static site built with [Hugo](https://gohugo.io).

The texts are in `data/home/`, written in Markdown, the templates in `layouts/`, and the CSS, JavaScript, icons and photos in `assets/`. Hugo resizes the photos and converts them to WebP.

## Development

Install the **withdeploy** edition of Hugo, for example `hugo_withdeploy_<version>_darwin-universal.pkg` from the [Hugo releases](https://github.com/gohugoio/hugo/releases). The standard edition lacks `hugo deploy`.

```sh
hugo server
```

The site is then available at http://localhost:1313.

## Deployment

The site is hosted on S3 behind CloudFront, as configured under `[deployment]` in `hugo.toml`. You need AWS credentials with access to both, for example through `AWS_PROFILE`.

```sh
hugo --cleanDestinationDir   # build into public/
hugo deploy --dryRun         # show what would change
hugo deploy                  # upload to S3 and invalidate the CloudFront cache
```

`hugo deploy` doesn't build the site, so always run `hugo` first. It also removes files from the bucket that are no longer in `public/`.

## License

The code is available under the [MIT License](LICENSE). This doesn't cover the photos and texts, which are © Peter Postma, or the icons, which keep their own licenses: [Font Awesome Free](https://fontawesome.com/license/free) and [Devicon](https://github.com/devicons/devicon/blob/master/LICENSE).
