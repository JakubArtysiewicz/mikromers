package com.jakart.mikromers.view;

import com.jakart.mikromers.model.User;
import com.jakart.mikromers.service.UserService;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route("/usersVadin")
public class UserView extends VerticalLayout {

  public UserView(UserService userService) {

    Grid<User> grid = new Grid<>(User.class);

    grid.setItems(userService.getAllUsers());

    add(grid);
  }
}
