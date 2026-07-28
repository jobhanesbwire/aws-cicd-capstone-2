# AWS CI/CD Capstone 2

This project demonstrates an AWS-based CI/CD workflow for deploying a containerized application using Amazon ECR, ECS, CodeBuild, CodeDeploy, and an Application Load Balancer.

## Deployment walkthrough

The following screenshots capture the main steps taken during the setup and deployment process:

1. ECR repository created successfully.
   ![ECR repository created successfully](screenshots/1-ecr-repository-created-successfully.jpeg)

2. IAM role created for service access.
   ![IAM role created](screenshots/2-iam-role-created.jpeg)

3. Security group created for the application environment.
   ![Security group created](screenshots/3-security-group-created.jpeg)

4. Application cloned and built on AWS.
   ![Application cloned and built on AWS](screenshots/4-app-cloned-builded-on-aws.jpeg)

5. Application Load Balancer created successfully.
   ![Application Load Balancer created](screenshots/5-created-application-load-balancer.jpeg)

6. Port listener configured for HTTP on port 8080.
   ![Port listener configured](screenshots/6-added-port-listener-http-8080.jpeg)

7. ECS cluster created for the deployment environment.
   ![ECS cluster created](screenshots/7-ecs-cluster-created-here.jpeg)

8. Task execution completed successfully.
   ![Task execution completed](screenshots/8-task-excecussion-done.jpeg)

9. CodeDeploy role created for deployment automation.
   ![CodeDeploy role created](screenshots/9-codedeploy-role-created-as-per-the-screenshort.jpeg)

10. ECS Blue/Green service created for safer deployments.
    ![ECS Blue/Green service created](screenshots/10-created-the-ecs-blue-green-service.jpeg)

11. CodeBuild project created successfully.
    ![CodeBuild project created](screenshots/11-codebuild-project-created-well.jpeg)

12. CodeDeploy was reached, but the account was stopped during the process.
    ![CodeDeploy account issue](screenshots/12-while-going-to-code-deploy,-my-account-keeps-on-stopping-here.jpeg)

Overall, the setup focused on preparing the AWS infrastructure, building the application, and configuring the deployment pipeline for automated delivery. The screenshots show the major milestones and one issue encountered while progressing through CodeDeploy.
