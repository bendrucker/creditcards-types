import Type from '../type.js'

export default Type({
  name: 'Discover',
  digits: [16, 19],
  pattern: /^6(011\d|4[4-9]\d{2}|5\d{3})\d{11,14}$/,
  eagerPattern: /^6(011|4[4-9]|5)/,
  groupPattern: /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?(\d{1,3})?/
})
