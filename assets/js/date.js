const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

export const getCurrentYearMonth = () => {
	const date = new Date()
	const year = date.getFullYear()
	const month = date.getMonth() + 1
	
	return year + '-' + formatNumber(month)
}


