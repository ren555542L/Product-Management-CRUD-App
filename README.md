# 📦 Product Management CRUD Application

A comprehensive Full Stack Product Management System built with **Spring Boot** backend and **HTML, CSS, JavaScript** frontend. This application performs CRUD operations (Create, Read, Update, Delete) on products through a modern, interactive REST API.

## 🎯 Overview

This project demonstrates a complete web application with a responsive user interface and robust backend API. It showcases best practices for building scalable applications with proper separation of concerns and RESTful architecture.

## ✨ Features

- ✅ **Add New Products** – Create products with details and specifications
- 📖 **View All Products** – Display all products in an organized, sortable table
- ✏️ **Update Existing Products** – Edit product information seamlessly
- 🗑️ **Delete Products** – Remove products with confirmation
- 🔄 **RESTful API** – Clean, standard API architecture
- ⚡ **Dynamic UI** – Updates without page reloads using Fetch API
- 📱 **Responsive Design** – Works across different screen sizes
- 💾 **Persistent Storage** – H2 in-memory database with Hibernate ORM

## 🛠️ Technologies Used

### Frontend
- **HTML5** – Semantic markup and page structure
- **CSS3** – Modern styling, flexbox, and responsive layout
- **JavaScript (ES6+)** – DOM manipulation and asynchronous API calls using Fetch API

### Backend
- **Spring Boot** – Rapid application development framework
- **Spring Web** – RESTful web service development
- **Spring Data JPA** – Data access layer abstraction
- **Hibernate** – ORM for database operations
- **H2 Database** – Embedded in-memory relational database
- **Maven** – Dependency management and build tool
- **Apache Tomcat** – Embedded servlet container

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Java Development Kit (JDK)** – Version 8 or higher
- **Maven** – Version 3.6 or higher
- **Git** – For version control
- **Any Modern Web Browser** – Chrome, Firefox, Safari, or Edge

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/ren555542L/Product-Management-CRUD-App.git
cd Product-Management-CRUD-App
```

### 2. Build the Project
```bash
mvn clean install
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

Alternatively, you can run the generated JAR file:
```bash
java -jar target/product-management-app.jar
```

## 💻 Usage

### Accessing the Application
1. Open your web browser
2. Navigate to `http://localhost:8080`
3. The Product Management dashboard will load

### Performing CRUD Operations

#### **Create a Product**
- Fill in the product name, description, price, and quantity fields
- Click the "Add Product" button
- The new product will appear in the table below

#### **Read Products**
- All products are displayed in a table format
- View product details including ID, name, description, price, and quantity

#### **Update a Product**
- Click the "Edit" button next to the product you want to update
- Modify the product information in the form
- Click "Update Product" to save changes

#### **Delete a Product**
- Click the "Delete" button next to the product
- Confirm the deletion when prompted
- The product will be removed from the list

## 📁 Project Structure

```
Product-Management-CRUD-App/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── example/
│   │   │           ├── controller/    # REST API endpoints
│   │   │           ├── service/       # Business logic
│   │   │           ├── repository/    # Data access layer
│   │   │           ├── entity/        # JPA entities
│   │   │           └── Application.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html         # Main UI
│   │       │   ├── styles.css         # Styling
│   │       │   └── script.js          # Frontend logic
│   │       └── application.properties
│   └── test/                          # Unit and integration tests
├── pom.xml                            # Maven configuration
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | Retrieve all products |
| `GET` | `/api/products/{id}` | Get a specific product by ID |
| `POST` | `/api/products` | Create a new product |
| `PUT` | `/api/products/{id}` | Update an existing product |
| `DELETE` | `/api/products/{id}` | Delete a product |

### Example API Requests

**Get All Products:**
```bash
curl -X GET http://localhost:8080/api/products
```

**Create a Product:**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "quantity": 10
  }'
```

**Update a Product:**
```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Laptop",
    "description": "Updated description",
    "price": 1099.99,
    "quantity": 15
  }'
```

**Delete a Product:**
```bash
curl -X DELETE http://localhost:8080/api/products/1
```

## 📝 Configuration

### Database Configuration
The H2 database is configured in `application.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.h2.console.enabled=true
```

Access H2 Console at: `http://localhost:8080/h2-console`

### Server Port
Default port is `8080`. To change it, modify `application.properties`:
```properties
server.port=8888
```

## 🧪 Testing

Run unit and integration tests using Maven:

```bash
mvn test
```

## 📚 Learning Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Guide](https://spring.io/projects/spring-data-jpa)
- [Hibernate ORM](https://hibernate.org/)
- [RESTful Web Services](https://restfulapi.net/)
- [JavaScript Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 🐛 Troubleshooting

### Port 8080 Already in Use
```bash
# Find and kill the process using port 8080
# On Linux/Mac:
sudo lsof -ti:8080 | xargs kill -9

# On Windows:
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Maven Build Fails
```bash
# Clear Maven cache and rebuild
mvn clean install -U
```

### H2 Database Issues
- H2 is in-memory, so data is lost on application restart
- To persist data, configure H2 to use a file-based database

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Search and filter functionality
- [ ] Pagination for product listing
- [ ] Batch operations (import/export)
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] API documentation with Swagger/OpenAPI
- [ ] Automated unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline integration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Created by [ren555542L](https://github.com/ren555542L)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an issue for any improvements or bug fixes.

## 📞 Support

For issues, questions, or suggestions, please open an issue on the [GitHub repository](https://github.com/ren555542L/Product-Management-CRUD-App/issues).

---

**Happy coding! 🎉**
