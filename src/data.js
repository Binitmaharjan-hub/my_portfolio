// Edit this file to update the site. All content lives here.

export const profile = {
  name: "Binit Maharjan",
  headline: "Shipping software reliably, from commit to cluster.",
  intro:
    "I'm Binit, a DevOps engineer in Kathmandu. I containerize applications, automate how they are built and deployed, and keep them observable, using Docker, Kubernetes, Terraform, Ansible and AWS.",
  email: "binitmaharjan94@gmail.com",
  github: "https://github.com/Binitmaharjan-hub",
  linkedin: "https://www.linkedin.com/in/binit-maharjan-4a5662309/",
  about: [
    "I work on the operations side of software: taking an application, packaging it, testing it, deploying it and watching it run. I understand backends, frontends and databases well enough to containerize and deploy them, and I have done that for Java, Python, FastAPI and Node.js apps.",
    "My practice comes from the Skill Sikshya DevOps program, where I built a project for each tool I use: Docker, Kubernetes, Jenkins, GitHub Actions, Ansible, Terraform, AWS, Prometheus and Grafana. I then combined them into an end-to-end delivery pipeline of my own.",
    "I prefer automation over manual steps.",
  ],
  facts: [
    ["Based in", "Kathmandu, Nepal"],
    ["Training", "Skill Sikshya DevOps Program"],
    ["Focus", "Containers, CI/CD, Kubernetes, cloud infrastructure, monitoring"],
  ],
};

export const pipeline = [
  ["Push", "A push to main starts two separate GitHub Actions workflows, one for the frontend and one for the backend."],
  ["Verify", "Each workflow runs npm ci, npm audit, then the tests and build."],
  ["Image", "The Docker image is pushed to Docker Hub, tagged latest, with the commit SHA and with the run number."],
  ["Sync", "Argo CD is connected to my GitHub repo and deploys the application from its Helm chart."],
  ["Expose", "MetalLB provides the external IP and Cloudflare Tunnel maps a domain to the service."],
];

export const flagship = {
  kind: "Personal project",
  title: "End-to-end delivery pipeline",
  body: [
    "A full delivery path for a frontend and a backend service, built to practise how code reaches a running cluster without manual steps.",
    "Separate CI workflows build and test each service, audit dependencies, and push tagged images to Docker Hub. Argo CD tracks the GitHub repository and applies the Helm chart, MetalLB gives the service an external IP, and Cloudflare Tunnel connects a domain.",
  ],
  tech: ["GitHub Actions", "Docker", "Docker Hub", "Helm", "Argo CD", "Kubernetes", "MetalLB", "Cloudflare Tunnel"],
};

export const projects = [
  { kind: "Program project", title: "Containerized multi-language apps", body: "Dockerfiles and Docker Compose setups for Java, Python, FastAPI and Node.js applications.", tech: ["Docker", "Docker Compose"] },
  { kind: "Program project", title: "CI/CD pipelines", body: "Automated build and deployment pipelines triggered from GitHub, in both Jenkins and GitHub Actions.", tech: ["Jenkins", "GitHub Actions", "Git"] },
  { kind: "Program project", title: "Kubernetes with GitOps", body: "Applications deployed on Kubernetes with Helm charts, and continuous delivery through Argo CD.", tech: ["Kubernetes", "Helm", "Argo CD"] },
  { kind: "Program project", title: "Infrastructure on AWS", body: "Cloud infrastructure provisioned as code with Terraform, using services such as VPC, subnets, internet and NAT gateways, EC2, S3, IAM and RDS.", tech: ["Terraform", "AWS"] },
  { kind: "Program project", title: "Configuration with Ansible", body: "Playbooks that automate server configuration and application setup over SSH.", tech: ["Ansible", "Linux", "SSH"] },
  { kind: "Program project", title: "Monitoring", body: "Metrics collection and dashboards for servers and containers, using node exporter.", tech: ["Prometheus", "Grafana", "Docker"] },
];

export const more = [
  ["Image scanning", "Trivy and Docker Scout checks on code and images."],
  ["Web server", "Nginx configured as a web server."],
  ["Virtual machines", "Environments built with Multipass, Vagrant, VirtualBox and KVM, with passwordless SSH."],
  ["Backup and recovery", "Restoring database data after a server failure, scripted in Bash."],
];

export const skills = [
  ["Linux and networking", "Linux, networking commands for DevOps, passwordless SSH, Bash scripting"],
  ["Containers and orchestration", "Docker, Docker Compose, Kubernetes, Helm"],
  ["CI/CD and GitOps", "Jenkins, GitHub Actions, Argo CD, Git, GitHub"],
  ["Cloud and automation", "AWS, Terraform, Ansible"],
  ["Monitoring and security", "Prometheus, Grafana, node exporter, Trivy, Docker Scout"],
  ["Web and virtualization", "Nginx, Multipass, Vagrant, VirtualBox, KVM"],
  ["Applications I containerize", "Java, Python, FastAPI, Node.js"],
  ["Working style", "Clear communication, teamwork, problem-solving"],
];
