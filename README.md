## **Feature List**

### **For Users:**

* Search for restaurants by Name or different Categories (Cuisine, Vegetarian/Vegan options, Price range, Ratings).  
* Submit reviews and ratings for restaurants.  
* View details, including reviews and ratings for each restaurant.  
* Search for restaurants by Location, integrating with a Maps API. This will include restaurants in our database and external database as well.   
* Register and Login.

### **For BusinessOwners:**

* Add new restaurant listings.  
* Update existing restaurant details (name, address, contact info, hours, photos, etc).  
* Login as a BusinessOwner.  
* View listings owned by the BusinessOwner (including restaurant chains).

### **For Admins:**

* Check all entries from all owners.   
* Check for duplicate listings.  
* Remove entries when businesses close down.

### **General Features:**

* APIs support JSON input/output with error handling and input validation.  
* APIs and UI functionality will be accessible based on User roles (User, Business Owner, Admin).  
* Deployment of APIs and database on AWS with an Auto Scaled EC2 Cluster and Load Balancer.

##  **Technologies Used**

* **Frontend**: React, HTML, CSS, JavaScript, Bootstrap.  
* **Backend**: Node.js, Express.js.  
* **Database**: MongoDB.  
* **Other Tools**: Maps API for geolocation features.  
* **Deployment**: AWS EC2 with Auto Scaling and Load Balancer.  
* **Version Control**: GitHub  
* **Authentication**: JWT and Bcrypt.

## **Component Diagram & Deployment Diagram**
https://docs.google.com/document/d/1mbZNhFfJ3wICgQ6BiebPZpTMMrwxk5GcUYatOqF45zM/edit?tab=t.0

## **UI WireFrames**
https://docs.google.com/document/d/1lVpNQX92-n-3YPk3KKtG4N4QuhS_mbW9FAak4AnJEzc/edit?tab=t.0

###  
### **Integration with other SaaS**
### **AWS** 
### **MongoDB Compass**
### **Google Cloud Console** 
https://docs.google.com/document/d/1umPwYNJNpjt9ZyInHE8f3yvyqp34CrB-yXCfRedvjAQ/edit?tab=t.0

## **How to Run the Application:**

1. Clone The application into your local machine.  
2. Go to the client/HungryHive and server directories and install all the node modules and dependencies. For terminal, just run the command “npm i” in the respective directories.  
3. To run the frontend server go to the directory mentioned above and run the command “npm start”.  
4. To run the backend server go to the directory mentioned above and run the command “node index.js”. (Since we have terminated our EC2 instance we will have to run this project locally.)  
5. Your client server would be up and running on port 3000 and your backend server will be running on port 5000\. 
