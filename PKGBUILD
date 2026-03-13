# Maintainer: Shubham Basak
pkgname=codelines
pkgver=1.0.0
pkgrel=1
pkgdesc="Count lines of code and store snapshots with date in TXT and JSON"
arch=('any')
url="https://github.com/shubhambasak/codelines"
license=('MIT')
depends=('nodejs')
source=("git+${url}.git")
sha256sums=('SKIP')

package() {
  cd "$srcdir/$pkgname"
  mkdir -p "$pkgdir/usr/lib/node_modules/$pkgname"
  cp -r index.js package.json scanner tracker docs "$pkgdir/usr/lib/node_modules/$pkgname/"
  mkdir -p "$pkgdir/usr/lib/node_modules/$pkgname/data/snapshots"
  mkdir -p "$pkgdir/usr/bin"
  ln -s "/usr/lib/node_modules/$pkgname/index.js" "$pkgdir/usr/bin/codelines"
}
