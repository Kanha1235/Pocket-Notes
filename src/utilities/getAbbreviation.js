export const getAbbreviation = (title)=>{
    const tempArr = title.split(' ',2);
    let abbrStr = '';
    tempArr.forEach(str => {
        abbrStr=abbrStr.concat(str[0]);
    });
    return abbrStr.toUpperCase();
}