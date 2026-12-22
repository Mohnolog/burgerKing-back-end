# King Burger - Back-End

API et serveur de la borne de commande King Burger.

## 📁 Arborescence du projet

back-end                               
├─ docs                                
│  └─ schema-architecture-backend.png  
├─ illustrations                       
│  └─ *.svg                            
├─ middlewares                         
│  └─ auth.js                          
├─ models                              
│  ├─ Category.js                      
│  ├─ Food.js                          
│  ├─ Order.js                         
│  └─ User.js                          
├─ routes                              
│  ├─ category.js                      
│  ├─ food.js                          
│  ├─ order.js                         
│  ├─ payment.js                       
│  └─ user.js                          
├─ tools                               
│  ├─ convertToBase64.js               
│  └─ createDefaultCategories.js       
├─ index.js                            
├─ package-lock.json                   
├─ package.json                        
├─ README.md                           
└─ seed.js                             
                         


## 🗺️ Schéma d'architecture

![Architecture du Back-end](./docs/schema-architecture-backend.png)


Projet complet d'application de commande de burgers (Stack MERN).

## 🚀 Démarrage en local

### 1. back-end

```bash
cd back-end
yarn
yarn dev
```


## 🌐 Liens de Production
- **Client :** https://king-burger-client.netlify.app

- **Admin :** https://king-burger-admin.netlify.app

- **Back-end API :** https://king-burger-back-end.onrender.com