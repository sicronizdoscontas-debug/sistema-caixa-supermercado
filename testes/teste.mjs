const crc16=s=>{let c=0xFFFF;for(const ch of s){c^=ch.charCodeAt(0)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
console.log('CRC 123456789 =',crc16('123456789'));
console.log('Troco 50-37.88 =',(50-37.88).toFixed(2));
