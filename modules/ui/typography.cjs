// One font stack for both HTML controls and canvas text. Keep lettering baked into the artwork.
const systemFont='Helvetica, "Helvetica Neue", Arial, sans-serif'
function applySystemFont(page){
 const styled=page.replaceAll('Arial,sans-serif',systemFont).replaceAll('px monospace','px '+systemFont)
 return styled.replace('<style>', '<style>:root{--fl-system-font:'+systemFont+'}button,select,input,textarea{font-family:var(--fl-system-font)}')
}
module.exports={systemFont,applySystemFont}
