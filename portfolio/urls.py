from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProjectViewSet, BlogPostViewSet
from .views import projects_view, project_detail_view, blog_view, blog_detail_view
from .views import home_view

router = DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'blogposts', BlogPostViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path('', home_view, name='home'), 
    path('projects/', projects_view, name='projects'),
    path('projects/<int:project_id>/', project_detail_view, name='project_detail'),
    path('blog/', blog_view, name='blog'),
    path('blog/<int:post_id>/', blog_detail_view, name='blog_detail'),
]
