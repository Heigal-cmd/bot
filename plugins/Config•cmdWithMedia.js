/* ARCHIVO EDITADO , CREADO O MEJORADO
POR EL CUERVO
CUERVO-TEAM-SUPREME
SE DEJAN CREDITOS PERRAS ES DE CUERVO
USO NO PRIVADO ES PUBLICO
PERO CUERVO SE ENCARGA
*/
const  {
    prototipo ,
    generarWAMessage ,
    areJidsSameUser
}  =  ( await  import ( '@whiskeysockets/baileys' ) ) . default

export  async  function  all ( m ,  chatUpdate )  {
    si  ( m.isBaileys ) devolver 
    si  ( ! m . mensaje )  devolver
    si  ( ! m . msg . fileSha256 )  devolver
    if  ( ! ( Buffer . from ( m . msg . fileSha256 ) . toString ( 'base64' )  in  global . db . data . sticker ) )  return

    let  hash  =  global . db . data . sticker [ Buffer . from ( m . msg . fileSha256 ) . toString ( 'base64' ) ]
    let  { texto , mentionJid }  =  hash
    let  messages  =  await  generateWAMessage ( m . chat ,  {  text : text ,  mentions : mentionJid  } ,  {
        userJid : este.usuario.id ,
        citado : m . citado  &&  m . citado . fakeObj
    } )
    mensajes . clave . de mí  =  sonJidsSameUser ( m . remitente ,  este . usuario . id )
    mensajes.clave.id = m.clave.id  
    mensajes . empujarNombre  =  m . empujarNombre
    Si  ( m.isGroup ) mensajes.participante = m.sender   
    sea  msg  =  {
        ... chatActualizar ,
        mensajes : [ proto . Información de mensaje web . fromObject ( mensajes ) ] ,
        tipo : 'añadir'
    }
    this.ev.emit ( ' messages.upsert ' , msg ) 
      }
