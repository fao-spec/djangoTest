from django.shortcuts import render, get_object_or_404

# Create your views here.

from rest_framework import viewsets
from .models import Project, BlogPost
from .serializers import ProjectSerializer, BlogPostSerializer

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer

def home_view(request):
    return render(request, "home.html")

def projects_view(request):
    projects = Project.objects.all()
    return render(request, "projects.html", {"projects": projects})

def project_detail_view(request, project_id):
    project = get_object_or_404(Project, id=project_id)
    return render(request, "project_detail.html", {"project": project})

def blog_view(request):
    blogposts = BlogPost.objects.all()
    return render(request, "blog.html", {"blogposts": blogposts})

def blog_detail_view(request, post_id):
    post = get_object_or_404(BlogPost, id=post_id)
    return render(request, "blog_detail.html", {"post": post})
