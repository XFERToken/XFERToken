export default async function handler(req,res){
 if(req.headers.authorization!==`Bearer ${process.env.CRON_SECRET}`)return res.status(401).json({error:'Unauthorized'});
 // Scheduler worker is intentionally safe until a persistent queue, media storage,
 // and approved platform OAuth credentials are configured.
 return res.status(200).json({ok:true,message:'XFER scheduler endpoint is online; publishing adapters are not configured yet.'});
}