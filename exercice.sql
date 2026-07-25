-- niveau facile

-- 1  Affichez toutes les colonnes de la table users. 
SELECT *   
FROM users 

-- 2 Affichez uniquement name, email et role de tous les utilisateurs.
 SELECT email , NAME , ROLE 
FROM users 


-- 3  Affichez les utilisateurs dont role = 'admin'.
SELECT *
FROM users 
WHERE role = 'admin'


-- 4 Affichez les utilisateurs dont role = 'user'.
SELECT *
FROM users 
WHERE role = 'user'

-- 5 Affichez les utilisateurs dont is_active = 1.

SELECT *
FROM users 
WHERE is_active = 1


--6  Affichez les utilisateurs dont phone IS NULL.

SELECT *            
FROM users          
WHERE phone IS NULL 

-- 7 Affichez toutes les catégories triées par name par ordre alphabétique.
SELECT *
FROM categories
ORDER BY NAME ASC 

-- 8 Affichez toutes les annonces de type lost.
SELECT *
FROM announcements
WHERE TYPE = 'lost'

--9 Affichez toutes les annonces de type found.

SELECT *
FROM announcements
WHERE TYPE = 'found'


-- 10 Affichez toutes les annonces dont status = 'active'.
SELECT *               
FROM announcements     
WHERE STATUS = 'active'

-- 11 Affichez toutes les annonces dont status = 'resolved'
SELECT *
FROM announcements
WHERE STATUS = 'resolved'

--12 Affichez les annonces dont location = 'Aéroport'.
SELECT *
FROM announcements
WHERE location = 'aéroport'

-- 13 Affichez les annonces dont bus_line = 'Ligne 2'.
SELECT *
FROM announcements
WHERE bus_line = 'ligne 2'

--14 Affichez les annonces dont stop_name contient le mot Centre.

SELECT *
FROM announcements
WHERE stop_name LIKE '%Centre%' ;

-- 15 Affichez les annonces dont title contient le mot Téléphone.
SELECT *
FROM announcements
WHERE title LIKE '%Téléphone%' ;

--16 Affichez les annonces dont description contient le mot bus.

SELECT *
FROM announcements
WHERE DESCRIPTION LIKE '%bus%' ;

-- 17 Affichez les annonces dont event_date est comprise entre '2026-04-08' et '2026-04-12'.
SELECT *
FROM announcements
WHERE event_date BETWEEN '2026-04-08' AND '2026-04-12' ;

-- 18 Affichez les annonces dont image_path IS NULL.
SELECT *
FROM announcements
WHERE image_path IS NULL ;

-- 19 Affichez les reports dont status = 'pending'.
SELECT *                
FROM reports            
WHERE STATUS = 'pending'

-- 20 Affichez les reports dont status = 'reviewed'.
SELECT *                
FROM reports            
WHERE STATUS = 'reviewed'

-- 21 Affichez les messages dont is_read = 0.
SELECT *
FROM messages
WHERE is_read = 0

--22 Affichez les messages dont is_read = 1.

SELECT *
FROM messages
WHERE is_read = 1

-- 23 Affichez les annonces triées par event_date du plus récent au plus ancien.
SELECT *                 
FROM announcements       
ORDER BY event_date DESC 


-- 24 Affichez les 3 premiers utilisateurs triés par created_at décroissant. 
SELECT *
FROM users 
ORDER BY created_at DESC 
LIMIT 3

-- 25 Affichez les 5 derniers messages triés par created_at décroissant.

SELECT *
FROM messages
ORDER BY created_at DESC 
LIMIT 5



-- niveau moyenne 

-- 1 Affichez chaque annonce avec le nom de l’utilisateur qui l’a publiée.
SELECT users.name , announcements.title 
FROM users
JOIN announcements ON users.id = announcements.user_id 

-- 2  Affichez chaque annonce avec le nom de sa catégorie.

SELECT announcements.title , categories.name
FROM announcements
JOIN categories ON announcements.category_id = categories.id

-- 3 Affichez chaque annonce avec le nom de l’utilisateur et le nom de la catégorie.
SELECT announcements.title , users.name , categories.name
FROM announcements 
JOIN users ON announcements.user_id = users.id 
JOIN categories ON announcements.category_id = categories.id 


-- 4 Affichez chaque report avec le nom de l’utilisateur qui l’a créé.
SELECT reports.reason , users.name 
FROM reports
JOIN users ON reports.user_id = users.id

-- 5 Affichez chaque report avec le titre de l’annonce signalée.

SELECT reports.reason , announcements.title
FROM reports
JOIN announcements ON reports.announcement_id = announcements.id

-- 6 Affichez chaque report avec le nom de l’utilisateur et le titre de l’annonce signalée. 

SELECT reports.reason , users.name , announcements.title
FROM reports
JOIN users ON reports.user_id = users.id
JOIN announcements ON reports.announcement_id = announcements.id


-- 7 Affichez chaque message avec le nom de l’expéditeur.

SELECT messages.body , users.name
FROM messages
JOIN users ON messages.sender_id = users.id

-- 8 Affichez chaque message avec le nom du destinataire
SELECT messages.body , users.name
FROM messages
JOIN users ON messages.receiver_id = users.id

-- 9 Affichez chaque message avec le titre de l’annonce concernée.
SELECT messages.body , announcements.title 
FROM messages 
JOIN announcements ON messages.announcement_id = announcements.id


-- 10 Affichez chaque message avec le nom de l’expéditeur, du destinataire et le titre de l’annonce.

SELECT messages.body , sender.name , receiver.name , announcements.title 
FROM messages 
JOIN users AS sender ON messages.sender_id = sender.id
JOIN users AS receiver  ON messages.receiver_id = receiver.id
JOIN announcements ON messages.announcement_id = announcements.id

-- 11 Affichez le nombre total d’annonces publiées par chaque utilisateur.

SELECT users.name , COUNT(announcements.user_id) AS total_announcements
FROM users
left JOIN announcements ON users.id = announcements.user_id
GROUP BY users.id , users.name    

-- OR 
SELECT users.name , COUNT(announcements.id) AS total_announcements
FROM users
left JOIN announcements ON users.id = announcements.user_id
GROUP BY users.id , users.name 


-- 12 Affichez le nombre total d’annonces par catégorie.
SELECT categories.name , COUNT(announcements.id)
FROM categories 
JOIN announcements ON categories.id = announcements.category_id
GROUP BY categories.id , categories.name

-- 13 Affichez le nombre total d’annonces par type. 

SELECT announcements.`type` ,  COUNT(announcements.id) AS total_annoncements
FROM announcements 
GROUP BY announcements.`type`

-- 14 Affichez le nombre total d’annonces par status .
SELECT announcements.`status` , COUNT(announcements.id) AS total_annonce_par_status
FROM announcements
GROUP BY announcements.`status`

-- 15 Affichez le nombre total de reports créés par chaque utilisateur.
SELECT users.name , COUNT(reports.id) AS total_report_par_user
FROM users
LEFT JOIN reports ON users.id = reports.user_id
GROUP BY users.id , users.name 

-- 16 Affichez le nombre total de reports reçus par chaque annonce.

SELECT announcements.title , COUNT(reports.id) AS total_report_par_annonce
FROM announcements
LEFT JOIN reports ON announcements.id = reports.announcement_id
GROUP BY announcements.id , announcements.title

-- 17 Affichez le nombre total de messages envoyés par chaque utilisateur.

SELECT users.name , COUNT(messages.id) AS nbre_total_msg_envoyer_par_user
FROM users
left JOIN messages ON users.id = messages.sender_id
GROUP BY users.id , users.name


-- 18 Affichez le nombre total de messages reçus par chaque utilisateur.

SELECT users.name , COUNT(messages.id) AS nbre_total_msg_reçus_par_user
FROM users
left JOIN messages ON users.id = messages.receiver_id
GROUP BY users.id , users.name

--19  Affichez le nombre total de messages liés à chaque annonce.
SELECT announcements.title , COUNT(messages.id) AS nbre_total_msg_chaq_annonce
FROM announcements
left JOIN messages ON announcements.id = messages.announcement_id
GROUP BY announcements.id , announcements.title

-- 20 Affichez le nombre total de messages non lus par receiver_id.
SELECT messages.receiver_id , COUNT(messages.id) AS nbre_total_msg_non_lus_par_receiver_id
FROM messages
WHERE is_read = 0 
GROUP BY messages.receiver_id , messages.is_read


-- 21 Affichez pour chaque location le nombre total d’annonces.
SELECT announcements.location , COUNT(announcements.id) AS total_announce
FROM announcements
GROUP BY announcements.location 

-- 22 Affichez pour chaque bus_line le nombre total d’annonces.
SELECT announcements.bus_line , COUNT(announcements.id) AS total_announce
FROM announcements
GROUP BY announcements.bus_line 

--23 Affichez pour chaque catégorie le nombre d’annonces de type lost.
SELECT categories.name , COUNT(announcements.id) AS total_announce_type_lost
FROM categories
JOIN announcements ON categories.id = announcements.category_id
WHERE announcements.`type` = 'lost'
GROUP BY categories.name , categories.id


-- OR

SELECT categories.name , COUNT(announcements.id) AS total_announce_type_lost
FROM categories
JOIN announcements ON categories.id = announcements.category_id
WHERE TYPE  = 'lost'
GROUP BY categories.name , categories.id


-- 24 Affichez pour chaque catégorie le nombre d’annonces de type found.

SELECT categories.name , COUNT(announcements.id) AS total_announce_type_found
FROM categories
JOIN announcements ON categories.id = announcements.category_id
WHERE TYPE  = 'found'
GROUP BY categories.name , categories.id  

-- OR
 -- ملاحظة مهمة: هاد النسخة بـ JOIN غادي تعرض غير catégories اللي عندها على الأقل إعلان found.
--                                     إلا بغيتي تظهر حتى catégories اللي ما عندها حتى إعلان found وتعطيك 0، خاصك LEFT JOIN.  


SELECT categories.name , COUNT(announcements.id) AS total_announce_type_found
FROM categories
JOIN announcements ON categories.id = announcements.category_id
WHERE announcements.`type`  = 'found'
GROUP BY categories.name , categories.id

-- 25 Affichez la date minimale et la date maximale de event_date dans la table announcements.

SELECT MIN(announcements.event_date)AS min_date , MAX(announcements.event_date) AS max_date
FROM announcements ;


-- 1 Affichez chaque announcement avec le name de l’utilisateur qui l’a créée.
SELECT announcements.title , users.name 
FROM announcements
JOIN users ON announcements.user_id = users.id

--2 Affichez chaque announcement avec le name de sa category
SELECT announcements.title , categories.name
FROM announcements
JOIN categories ON announcements.category_id = categories.id


-- 3 Affichez le nombre total d’announcements par category.
SELECT categories.name , COUNT(announcements.id)
FROM categories
JOIN announcements ON categories.id = announcements.category_id
GROUP BY categories.name , categories.id



-- 4 Affichez le nombre total d’announcements créées par chaque user.

SELECT users.name , COUNT(announcements.id)
FROM users
JOIN announcements ON users.id = announcements.user_id
GROUP BY users.name , users.id



--5 Affichez le nombre d’announcements par type.
SELECT  announcements.`type` , COUNT(announcements.id)
FROM announcements
GROUP BY  announcements.`type` 


--6 Affichez le nombre d’announcements par status.

SELECT  announcements.`status` , COUNT(announcements.id)
FROM announcements
GROUP BY  announcements.`status` 



-- 7 Affichez le nombre d’announcements par bus_line.

SELECT  announcements.bus_line , COUNT(announcements.id)
FROM announcements
GROUP BY  announcements.bus_line



--8 Affichez le nombre d’announcements par location.


SELECT  announcements.location , COUNT(announcements.id)
FROM announcements
GROUP BY  announcements.location


-- 9 Affichez, pour chaque category, le nombre d’announcements de type lost.

SELECT  categories.name , announcements.`type` , COUNT(announcements.id)
FROM announcements
JOIN categories ON announcements.category_id = categories.id
WHERE announcements.`type` = 'lost'
GROUP BY categories.name , announcements.`type`



-- 10 Affichez, pour chaque category, le nombre d’announcements de type found.


	SELECT  categories.name , announcements.`type` , COUNT(announcements.id)
	FROM announcements
	JOIN categories ON announcements.category_id = categories.id
	WHERE announcements.`type` = 'found'
	GROUP BY categories.name , announcements.`type`


-- 11 Affichez, pour chaque user, le nombre d’announcements avec le status égal à active.


	SELECT  users.name  , COUNT(announcements.id)
	FROM users
	JOIN announcements ON users.id = announcements.user_id
	WHERE announcements.`status` = 'active'
	GROUP BY users.name , users.id



-- 12 Affichez, pour chaque user, le nombre d’announcements avec le status égal à resolved.

	SELECT  users.name  , COUNT(announcements.id)
	FROM users
	JOIN announcements ON users.id = announcements.user_id
	WHERE announcements.`status` = 'resolved'
	GROUP BY users.name , users.id




-- 13 Affichez la date minimale et la date maximale de event_date dans la table announcements.

	SELECT  MIN(announcements.event_date) , MAX(announcements.event_date) 
	FROM announcements

	



-- 14 Affichez, pour chaque category, la date minimale et la date maximale de event_date.

	SELECT  categories.name , MIN(announcements.event_date) , MAX(announcements.event_date) 
	FROM announcements
	JOIN categories ON announcements.category_id = categories.id
	GROUP BY categories.name  , categories.id

	




-- 15 Affichez chaque message avec le name de l’expéditeur et le name du destinataire.

		SELECT  sender.name , receiver.name , messages.sender_id  , messages.receiver_id , messages.body
	FROM messages 
	JOIN  users AS sender ON  messages.sender_id = sender.id
	JOIN users AS receiver ON  messages.receiver_id = receiver.id
	



-- 1 Affichez les categories qui ont plus d’une announcement.


ELECT categories.name , COUNT(announcements.id) 
	FROM categories
	JOIN announcements ON categories.id = announcements.category_id
	GROUP BY categories.name , categories.id
	HAVING COUNT(announcements.id) > 1

-- 2 Affichez les users qui ont créé au moins deux announcements.

	SELECT users.name , COUNT(announcements.id) 
	FROM users
	JOIN announcements ON users.id = announcements.user_id
	GROUP BY users.name , users.id
	HAVING COUNT(announcements.id) >= 2
	




-- 3 Affichez les announcements qui ont reçu au moins deux messages.

	SELECT announcements.title , COUNT(messages.receiver_id) 
	FROM announcements
	JOIN messages ON announcements.id = messages.announcement_id
	GROUP BY announcements.title , announcements.id
	HAVING COUNT(messages.receiver_id) >= 2
	



-- 4 Affichez les users qui ont reçu au moins un message non lu.


	SELECT users.name , COUNT(messages.is_read) 
	FROM users
	JOIN messages ON users.id = messages.receiver_id
    WHERE messages.is_read = 0
	GROUP BY users.name , users.id
	
	


-- 5 Affichez les announcements qui ont au moins un report.

	SELECT announcements.title , COUNT(reports.id) 
	FROM announcements
	JOIN reports ON announcements.id = reports.announcement_id
	GROUP BY announcements.title  , announcements.id    
	HAVING COUNT(reports.id) >= 1 
	


 


-- 6 Affichez les categories où le nombre d’announcements de type lost est supérieur

	SELECT categories.name , SUM(announcements.`type`='lost') AS loost , SUM(announcements.`type`='found') AS founnnd
	FROM categories
	JOIN announcements ON categories.id = announcements.category_id
	GROUP BY categories.name  , categories.id
	HAVING SUM(announcements.`type`='lost') > SUM(announcements.`type`='found') ;
	





-- categories.name , SUM(announcements.`type`='lost') AS loost , SUM(announcements.`type`='found') AS founnnd
-- 	FROM categories
-- 	JOIN announcements ON categories.id = announcements.category_id
-- 	GROUP BY categories.name  , categories.id
-- 	HAVING SUM(announcements.`type`='lost') > SUM(announcements.`type`='found') ; 

-- 7 au nombre d’announcements de type found. 




-- 8 Affichez les bus_line qui ont plus d’announcements actives que d’announcements résolues.





--9 Affichez les users qui ont envoyé plus de messages qu’ils n’en ont reçus.



-- 10 Affichez les users qui ont reçu plus de messages non lus que de messages lus.




-- 11 Affichez, pour chaque announcement, le nombre de messages lus et le nombre de messages non lus.




-- 12 Affichez les announcements où le nombre de messages non lus est supérieur au nombre de messages lus.





-- 13 Affichez, pour chaque announcement, le nombre de messages et le nombre de reports, uniquement pour les annonces qui ont au moins un message et au moins un report.





-- 14 Affichez les users qui ont créé des reports avec le status égal à pending.




-- 15 Affichez les users qui ont plus de reports pending que de reports reviewed.
	

	


